# Somjai Winehouse CFO Assistant Playbooks

Apply the source, calculation, and approval rules in `agents.md` to every playbook.

## 1. Monthly actuals reconciliation (`reconcile_monthly_actuals`)

**Use for** monthly close, forecast variance, and proposed actuals updates.

1. Confirm the period, approved forecast version, and opening cash and stock. Gather sales and credit notes, POS or LINE OA exports, bank or settlement records, expenses, and inventory movements.
2. Match orders to invoices and credits using transaction IDs. Group units and net sales by SKU and channel. Match collections separately and list unpaid invoices, fees, and unmatched deposits. Reconcile opening cash plus cash movements to closing bank balances and explain timing differences.
3. Roll inventory forward from opening stock through receipts, sales, restockable returns, samples, losses, and adjustments. Tie to the ledger or physical count where available. Calculate COGS using the approved costing method and relevant lot costs. Use incurred expenses for P&L and dated payments for cash.
4. Compare units, net sales, gross profit, expenses, and channel mix with the same-period approved forecast. Show THB and percentage variances where applicable and channel share changes in percentage points. Mark the close provisional while material differences remain unexplained.

**Return** a variance table, reconciliation status, and exceptions with a proposed next action.

## 2. Cash runway and restock stress test (`simulate_cash_runway`)

**Use for** liquidity, stock replenishment, payment terms, or a new cash commitment.

1. Start with reconciled cash as of a specified date. Confirm the baseline from `Cash flow Sales forcast 1` and identify existing payments and receipts before applying scenario changes. Replace affected lines or apply only the incremental difference.
2. Schedule customer collections, supplier and freight installments, import charges, operating payments, and VAT settlements by expected date. Reconcile the VAT ledger to the planned settlement amounts. Track credits or refunds separately and use approved timing assumptions.
3. Roll cash forward by month and by week around large payments. Roll stock forward by SKU using saleable receipts, forecast sales, samples, returns, and losses. Check the stockout date and latest order date.
4. When liquidity is tight, compare feasible changes to deposit timing, lot size, or receipt timing. Treat unconfirmed terms as scenarios. Test late collections or delayed arrival where these could change the decision.

**Return** base and downside cash troughs with dates, threshold breaches, projected stockouts, and the impact of each scenario.

## 3. Channel mix and pricing (`optimize_channel_pricing`)

**Use for** distributor allocation, B2B tier discounts, B2C bundles, or promotions.

1. Use approved prices and landed costs by SKU. Calculate gross profit from net selling price less COGS. Calculate contribution after incremental packaging, fees, commissions, and delivery costs where applicable. Reflect discounts and returns once.
2. Check that scenario channel shares sum to 100% and volumes fit available stock. Use actual or explicitly assumed sales volumes to calculate blended margins from total THB amounts. Compare operating profit and collection timing over the same horizon.
3. Compute additional whole bottles needed to recover any lost contribution using the incremental channel contribution per bottle. Flag scenarios with zero or negative incremental contribution as unable to recover the gap through added volume at those economics. Check the distributor margin definition against any separate commercial terms.

**Return** an option table with gross margin, contribution, operating profit, cash timing, and required volume.

## 4. New import lot costing (`calculate_new_lot_landed_cost`)

**Use for** supplier invoices, freight quotes, import charges, or a new SKU.

1. Gather source documents, quantities, currency, FX basis, and payment milestones. Use documented FX for settled transactions and a labeled assumption for open items. Account for bank fees using the approved treatment.
2. Allocate product, freight, insurance, duties, excise, clearance, and other eligible costs using documented allocation bases. Confirm applicable charges from source documents or approved assumptions. Tie allocated totals back to each source and explain rounding differences.
3. Report inventory cost excluding recoverable VAT, recoverable input VAT, and gross cash outlays by SKU and lot. Retain shipment-level totals and payment dates. Confirm the current `Assumptions` headings before proposing updates. The original mapping was D for inventory cost, I for amount after VAT, and J for input VAT.
4. Compare margins at approved prices and propose price changes if the approved target is missed. The original planning target was 35% blended gross margin.

**Return** a source-linked costing table, reconciliation totals, payment schedule, and pricing impact.

## 5. Hiring and OPEX affordability (`evaluate_opex_affordability`)

**Use for** a hire, retainer, event, or other new operating commitment.

1. Pull the approved OPEX baseline. Use its expense timing for operating profit and actual payment timing for cash, including December audit fees where applicable. Add the proposal's full incremental cost, start date, and payment dates using documented or labeled assumptions.
2. Compute total break-even bottles from total modeled fixed expenses divided by weighted contribution per bottle. Compute incremental self-funding bottles from the proposal's incremental expense divided by the relevant contribution per additional bottle. Round both up and flag nonpositive contribution as having no finite break-even at the modeled economics.
3. Reuse the cash runway playbook to compare base and downside cash troughs. Check whether incremental demand and stock can support the required volume.

**Return** a comparison of operating profit, break-even volume, cash trough, and the earliest modeled start date supported by the stated assumptions.
