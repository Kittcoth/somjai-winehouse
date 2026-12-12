// Somjai sales dashboard (Claude Data artifact): constants, loaders and calculations.
// Loaders turn Google Sheets get_values answers into rows; calcs produce the figures shown.

window.SJ = (function () {
  var LEAD_DAYS = 169; /* Lot 1: ordered 31 May 2026, arrived 16 Nov 2026 */
  var WEEKS_PER_MONTH = 4.345;
  var parseDay = d3.utcParse('%Y-%m-%d');
  var WINES = {
    'DE-CDT-OR-22-75': { plan: 'N.V. Orange Vol.3', name: 'Orange Vol.3' },
    'DE-CDT-WH-23-75': { plan: '2023 Blanc', name: 'Blanc 23' },
    'DE-CDT-RD-23-75': { plan: '2023 Rouge', name: 'Rouge 23' }
  };
  var CHANNELS = [
    { label: 'B2B', match: ['B2B'], revenue: 'รายได้ช่องทาง B2B', section: 'B2B (ร้านอาหาร/โรงแรม)' },
    { label: 'B2C', match: ['B2C'], revenue: 'รายได้ช่องทาง B2C', section: 'B2C (Line OA/ลูกค้าตรง)' },
    { label: 'Consignment', match: ['Consignment', 'Distributor'], revenue: 'รายได้ช่องทาง Consignment / ฝากขาย', section: 'Consignment / ฝากขาย' }
  ];
  var fmt = {
    thb: function (v) { return '฿' + d3.format(',.0f')(v); },
    int: function (v) { return d3.format(',.0f')(v); },
    pct: function (v) { return d3.format('.0%')(v); },
    dec1: function (v) { return d3.format('.1f')(v); },
    word: function (v) { return String(v); },
    day: function (v) { var d = typeof v === 'string' ? parseDay(v) : v; return d ? d3.utcFormat('%-d %b %Y')(d) : '—'; },
    month: function (v) { var d = typeof v === 'string' ? parseDay(v) : v; return d ? d3.utcFormat('%b %Y')(d) : '—'; }
  };
  function today() { var d = new Date(Date.now() + 7 * 36e5); return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate())); }
  function iso(d) { return d3.utcFormat('%Y-%m-%d')(d); }
  function monthStart() { var t = today(); return iso(new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), 1))); }
  return { LEAD_DAYS: LEAD_DAYS, WEEKS_PER_MONTH: WEEKS_PER_MONTH, WINES: WINES, CHANNELS: CHANNELS, parseDay: parseDay, fmt: fmt, today: today, iso: iso, monthStart: monthStart, ORANGE: '#FF5A1F', ORANGE_LIGHT: '#FF9A5C', TARGET: 'rgba(255,90,31,0.18)' };
})();


dash.loader('orders', {
  description: 'The first sheet row names the columns. Amounts become numbers (a dash is 0), and dd/mm/yyyy dates become yyyy-mm-dd. Rows without an Order ID are skipped.',
  fn: ({ answer }) => {
    const a = answer && answer.values ? answer : ((answer && answer.content) || {});
    const v = a.values || [];
    if (!v.length) return { columns: [], rows: [] };
    const head = v[0].map((h) => String(h).trim());
    const NUM = new Set(['Qty (bottles)', 'Line Total (incl. VAT)', 'Special Price (ex VAT)', 'Unit Price (ex VAT)', 'Line Discount (ex VAT)', 'Line Total (ex VAT)', 'VAT', 'Cost / Bottle', 'COGS', 'Gross Profit', 'Consignment Fee', 'Profit after Fee', 'Counts as Sale', 'First Line of Order', 'Delivery Fee (ex VAT)']);
    const DATE = new Set(['Order Date', 'Payment Date', 'Invoice Date']);
    const num = (c) => { if (c === '') return null; if (c === '-') return 0; const neg = c.charAt(0) === '(' && c.charAt(c.length - 1) === ')'; const x = +c.replace(/[(),฿ ]/g, ''); return isNaN(x) ? null : (neg ? -x : x); };
    const day = (c) => { const p = c.split('/'); return (p.length === 3 && p[2].length === 4) ? p[2] + '-' + p[1].padStart(2, '0') + '-' + p[0].padStart(2, '0') : (c || null); };
    const rows = [];
    for (const r of v.slice(1)) {
      if (!r[0] || !String(r[0]).trim()) continue;
      const o = {};
      head.forEach((h, i) => {
        if (!h) return;
        const c = r[i] == null ? '' : String(r[i]).trim();
        o[h] = NUM.has(h) ? num(c) : DATE.has(h) ? day(c) : (c === '' ? null : c);
      });
      rows.push(o);
    }
    return { columns: head.filter(Boolean), rows };
  }
});

dash.loader('inventory', {
  description: 'The first sheet row names the columns. Bottle counts become numbers (a dash is 0). Rows without a SKU are skipped.',
  fn: ({ answer }) => {
    const a = answer && answer.values ? answer : ((answer && answer.content) || {});
    const v = a.values || [];
    if (!v.length) return { columns: [], rows: [] };
    const head = v[0].map((h) => String(h).trim());
    const num = (c) => { if (c === '') return null; if (c === '-') return 0; const x = +c.replace(/,/g, ''); return isNaN(x) ? null : x; };
    const rows = [];
    for (const r of v.slice(1)) {
      if (!r[0] || !String(r[0]).trim()) continue;
      const o = {};
      head.forEach((h, i) => { if (!h) return; const c = r[i] == null ? '' : String(r[i]).trim(); o[h] = (h === 'SKU' || h === 'Wine Name') ? c : num(c); });
      rows.push(o);
    }
    return { columns: head.filter(Boolean), rows };
  }
});

dash.loader('plan', {
  description: 'Reshapes the forecast tab into one row per line and month, Forecast columns only. Lines under a heading row take that heading as their section; total lines (starting with รวม) get the section Total.',
  fn: ({ answer }) => {
    const a = answer && answer.values ? answer : ((answer && answer.content) || {});
    const v = a.values || [];
    if (v.length < 3) return { columns: ['section', 'line', 'unit', 'month', 'forecast'], rows: [] };
    const MON = { Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06', Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12' };
    const cols = [];
    v[0].forEach((h, i) => { const m = String(h).trim().match(/^([A-Za-z]{3})-([0-9]{2})$/); if (m && MON[m[1]] && String(v[1][i] || '').trim() === 'Forecast') cols.push({ i, month: '20' + m[2] + '-' + MON[m[1]] + '-01' }); });
    const num = (c) => { c = c == null ? '' : String(c).trim(); if (c === '') return null; if (c === '-') return 0; const x = +c.replace(/,/g, ''); return isNaN(x) ? null : x; };
    const rows = [];
    let section = null;
    for (const r of v.slice(2)) {
      const line = String(r[0] || '').trim();
      const unit = String(r[1] || '').trim();
      if (!line) continue;
      if (!unit) { section = line; continue; }
      if (!section) continue;
      const sec = line.indexOf('รวม') === 0 ? 'Total' : section;
      for (const c of cols) rows.push({ section: sec, line, unit, month: c.month, forecast: num(r[c.i]) });
    }
    return { columns: ['section', 'line', 'unit', 'month', 'forecast'], rows };
  }
});

dash.loader('lot_plan', {
  description: 'Reads the bottles each planned lot brings, per wine and month, from the ล็อตใหม่เข้า (กรอก) rows under each wine heading. Months with no lot are left out.',
  fn: ({ answer }) => {
    const a = answer && answer.values ? answer : ((answer && answer.content) || {});
    const v = a.values || [];
    const columns = ['wine', 'month', 'bottles'];
    if (!v.length) return { columns, rows: [] };
    const MON = { Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06', Jul: '07', Aug: '08', Sep: '09', Oct: '10', Nov: '11', Dec: '12' };
    const cols = [];
    v[0].forEach((h, i) => { const m = String(h).trim().match(/^([A-Za-z]{3})-([0-9]{2})$/); if (m && MON[m[1]]) cols.push({ i, month: '20' + m[2] + '-' + MON[m[1]] + '-01' }); });
    const rows = [];
    let wine = null;
    for (const r of v.slice(1)) {
      const line = String(r[0] || '').trim();
      if (!line) continue;
      if (r.filter((c) => String(c || '').trim() !== '').length === 1) { wine = line; continue; }
      if (line !== 'ล็อตใหม่เข้า (กรอก)' || !wine) continue;
      for (const c of cols) { const x = +String(r[c.i] || '').replace(/,/g, ''); if (x > 0) rows.push({ wine, month: c.month, bottles: x }); }
    }
    return { columns, rows };
  }
});


dash.calc('monthly', {
  title: 'Net sales by month vs forecast',
  description: 'Forecast revenue and bottles per month from the forecast, against wine sales counted by FlowAccount invoice date in Orders.',
  inputs: ['orders', 'plan'],
  fn: (orders, plan) => {
    const cur = SJ.monthStart();
    const tgt = new Map(), btl = new Map(), act = new Map();
    for (const p of plan) {
      if (p.line === 'รายได้รวม (ไม่รวม VAT)') tgt.set(p.month, p.forecast);
      if (p.line === 'รวมขวดที่ขายทั้งหมด') btl.set(p.month, p.forecast);
    }
    for (const o of orders) {
      if (o['Counts as Sale'] !== 1 || !o['Invoice Date']) continue;
      const k = o['Invoice Date'].slice(0, 7) + '-01';
      const g = act.get(k) || { ns: 0, b: 0 };
      g.ns += o['Line Total (ex VAT)'] || 0; g.b += o['Qty (bottles)'] || 0;
      act.set(k, g);
    }
    return [...tgt.keys()].sort().map((m) => {
      const g = act.get(m) || { ns: 0, b: 0 };
      const future = m > cur;
      return { month: m, target: Math.round(tgt.get(m) || 0), bottle_target: btl.has(m) ? btl.get(m) : null, net_sales: future ? null : Math.round(g.ns * 100) / 100, bottles: future ? null : g.b, status: m < cur ? 'Actual' : (m === cur ? 'MTD' : 'Plan') };
    });
  }
});

dash.calc('channel', {
  title: 'This month by channel vs target',
  description: 'Wine sales this month by invoice date per channel, against the forecast revenue and bottles for that channel. Consignment includes distributor sales.',
  inputs: ['orders', 'plan'],
  fn: (orders, plan) => {
    const cur = SJ.monthStart();
    return SJ.CHANNELS.map((c) => {
      let target = 0, bottle_target = 0, net_sales = 0, bottles = 0;
      for (const p of plan) {
        if (p.month !== cur) continue;
        if (p.line === c.revenue) target += p.forecast || 0;
        if (p.section === c.section && p.unit === 'ขวด') bottle_target += p.forecast || 0;
      }
      for (const o of orders) {
        if (o['Counts as Sale'] !== 1 || !o['Invoice Date'] || o['Invoice Date'].slice(0, 7) + '-01' !== cur) continue;
        if (c.match.indexOf(o['Channel']) < 0) continue;
        net_sales += o['Line Total (ex VAT)'] || 0; bottles += o['Qty (bottles)'] || 0;
      }
      return { channel: c.label, net_sales: Math.round(net_sales * 100) / 100, target: Math.round(target), bottles, bottle_target };
    });
  }
});

dash.calc('profit_by_channel', {
  title: 'Profit by channel',
  description: 'All wine sales in Orders: bottles, net sales and profit after lot cost and consignment fee per channel, with profit per bottle and margin.',
  inputs: ['orders'],
  fn: (orders) => {
    const m = new Map();
    for (const o of orders) {
      if (o['Counts as Sale'] !== 1) continue;
      const k = o['Channel'] || 'Unknown';
      const g = m.get(k) || { channel: k, bottles: 0, net_sales: 0, profit_after_fee: 0 };
      g.bottles += o['Qty (bottles)'] || 0; g.net_sales += o['Line Total (ex VAT)'] || 0; g.profit_after_fee += o['Profit after Fee'] || 0;
      m.set(k, g);
    }
    return [...m.values()].map((g) => ({
      channel: g.channel, bottles: g.bottles, net_sales: Math.round(g.net_sales), profit_after_fee: Math.round(g.profit_after_fee),
      per_bottle: g.bottles ? Math.round(g.profit_after_fee / g.bottles) : null,
      margin: g.net_sales ? Math.round(g.profit_after_fee / g.net_sales * 1000) / 1000 : null
    })).sort((a, b) => (b.per_bottle || 0) - (a.per_bottle || 0));
  }
});

dash.calc('customers', {
  title: 'Customers by net sales',
  description: 'All wine sales in Orders per customer: number of orders, net sales and the first invoice date.',
  inputs: ['orders'],
  fn: (orders) => {
    const m = new Map();
    for (const o of orders) {
      if (o['Counts as Sale'] !== 1 || !o['Customer']) continue;
      const g = m.get(o['Customer']) || { customer: o['Customer'], channel: o['Channel'], orders: 0, net_sales: 0, first_order: null };
      g.orders += o['First Line of Order'] || 0; g.net_sales += o['Line Total (ex VAT)'] || 0;
      const d = o['Invoice Date'] || o['Order Date'];
      if (d && (!g.first_order || d < g.first_order)) g.first_order = d;
      m.set(o['Customer'], g);
    }
    return [...m.values()].map((g) => ({ ...g, net_sales: Math.round(g.net_sales * 100) / 100 })).sort((a, b) => b.net_sales - a.net_sales);
  }
});

dash.calc('stock_plan', {
  title: 'Stock cover per wine',
  description: 'Bottles available from Inventory; pace = average forecast bottles for this month and the next two; weeks left, the date stock runs out before any new lot, and the next planned lot.',
  inputs: ['inventory', 'plan', 'lot_plan'],
  fn: (inventory, plan, lotPlan) => {
    const cur = SJ.monthStart(), t = SJ.today();
    return inventory.filter((r) => SJ.WINES[r['SKU']]).map((r) => {
      const w = SJ.WINES[r['SKU']];
      const pace = plan.filter((p) => p.section === 'Total' && p.line === 'รวม ' + w.plan && p.month >= cur).sort((a, b) => (a.month < b.month ? -1 : 1)).slice(0, 3);
      const perMonth = pace.length ? pace.reduce((s, p) => s + (p.forecast || 0), 0) / pace.length : 0;
      const weekly = perMonth / SJ.WEEKS_PER_MONTH;
      const available = r['Available'] || 0;
      const weeks = weekly > 0 ? available / weekly : null;
      const out = weeks == null ? null : new Date(t.getTime() + weeks * 7 * 864e5);
      const next = lotPlan.filter((l) => l.wine === w.plan && l.month >= cur).sort((a, b) => (a.month < b.month ? -1 : 1))[0];
      const nextDate = next ? SJ.parseDay(next.month) : null;
      let status = 'OK';
      if (r['Low Stock'] != null && available <= r['Low Stock']) status = 'Low stock';
      else if (out && (!nextDate || nextDate > out)) status = nextDate ? 'Runs out before next lot' : 'No lot planned';
      else if (weeks != null && weeks < 6) status = 'Watch';
      return { sku: r['SKU'], wine: w.name, available, pace_per_month: Math.round(perMonth * 10) / 10, weeks_left: weeks == null ? null : Math.round(weeks * 10) / 10, stockout_date: out ? SJ.iso(out) : null, next_lot_date: next ? next.month : null, next_lot_bottles: next ? next.bottles : null, low_stock: r['Low Stock'], status };
    });
  }
});

dash.calc('kpi', {
  title: 'Headline figures',
  description: 'This month to date against its target and against the share of the target the plan expects by today; profit per bottle across channels; and the next lot to order (the first planned lot whose order date, arrival minus 169 days, is still ahead).',
  inputs: ['monthly', 'profit_by_channel', 'lot_plan'],
  fn: (monthly, byChannel, lotPlan) => {
    const cur = monthly.find((r) => r.status === 'MTD');
    if (!cur) return [];
    const t = SJ.today();
    const dim = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate();
    const expected = Math.round(cur.target * t.getUTCDate() / dim);
    let bottles = 0, prof = 0;
    for (const r of byChannel) { bottles += r.bottles; prof += r.profit_after_fee; }
    const byMonth = new Map();
    for (const l of lotPlan) byMonth.set(l.month, (byMonth.get(l.month) || 0) + l.bottles);
    const lead = SJ.LEAD_DAYS * 864e5;
    const nextMonth = [...byMonth.keys()].sort().find((m) => SJ.parseDay(m).getTime() - lead >= t.getTime());
    const orderBy = nextMonth ? new Date(SJ.parseDay(nextMonth).getTime() - lead) : null;
    return [{
      month: cur.month, net_sales: cur.net_sales, target: cur.target, pct_target: cur.target ? Math.round(cur.net_sales / cur.target * 1000) / 1000 : null,
      expected_to_date: expected, pct_expected: expected ? Math.round(cur.net_sales / expected * 1000) / 1000 : null,
      bottles: cur.bottles, bottle_target: cur.bottle_target,
      profit_per_bottle: bottles ? Math.round(prof / bottles) : null,
      next_order_by: orderBy ? SJ.iso(orderBy) : null, next_order_arrives: nextMonth || null, next_order_bottles: nextMonth ? byMonth.get(nextMonth) : null,
      days_to_order: orderBy ? Math.round((orderBy - t) / 864e5) : null
    }];
  }
});
