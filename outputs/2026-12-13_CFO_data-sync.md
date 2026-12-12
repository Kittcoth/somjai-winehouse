# Data sync and sales dashboard — handover (13 Dec 2026)

Written by: Claude (CFO Assistant + Project Manager work)
As of: 13 Dec 2026, 01:00 Bangkok
Purpose: tell Gemini, ChatGPT/Codex and any other tool what changed in the live files on 12–13 Dec 2026, so nobody redoes or undoes it.

## Agreed data rules (approved by Earth)

1. **SKU codes:** use the DE system everywhere (DE-CDT-OR-22-75 Orange Vol.3, DE-CDT-WH-23-75 Blanc 23, DE-CDT-RD-23-75 Rouge 23). The old CDT_001/002/003 codes are retired.
2. **Lot 1 received:** 84 Orange / 60 Blanc / 60 Rouge. The planned sales mix stays 40/30/30.
3. **Actual sales date:** count actual sales by the FlowAccount tax invoice date (Orders › Invoice Date). This applies to Operations, the forecast's actual columns and Finance's wine cost of sales.
4. **FlowAccount is the reference:** if a FlowAccount invoice has no matching order in Operations › Orders, add the order to Operations from the FlowAccount data.
5. **Delivery fees:** keep Orders for wine only. Record any delivery or packing fee in Orders › Delivery Fee (ex VAT), on the first line of the order only. It is not wine sales: leave it out of bottles, COGS, the forecast and the sales dashboard. FlowAccount books it as service income (41210).

## What changed in the live files

### Somjai - Operations (1_mUZsqKW0SSp6D2hpvzh47KTeupPYGlUGV0cOuyqWo4)
- Replaced the SKU codes with the DE codes on every tab.
- Orders: added column AF **Invoice Date** (a formula that reads the date from the FA invoice number) and column AG **Delivery Fee (ex VAT)** (typed in).
- Customers row 23: added **บริษัท บราสสิก้า แฟมมิลี่ จำกัด** (B2B, Wine bar, contact Cong Wen, tax ID 0105561193065), a friend of the team.
- Orders row 3: added order **20261211001**, taken from FlowAccount INV202612110001 (11 Dec): 1 Blanc at ฿1,450 ex VAT (B2B Tier 1, approved friend price), paid in cash, plus a ฿150 delivery fee. Its status is Delivered, assumed because the invoice is paid.

### Somjai_Sales_Forecast (1PS98YQXjptCRYtEvukqp5ayKm0_4o3QIQUchY5Bh9SY)
- New tab **Ops Actuals**: imports Orders and adds up actual bottles and net sales by channel, wine and invoice month.
- The actual columns on **Sales Forecast** (hidden; Finance reads this tab) and **Forecast Scenario 1** now come from Ops Actuals.
- December actual: 2 bottles, ฿3,216 ex VAT (B2C ฿1,766, B2B ฿1,450).

### Somjai - Finance (13iSLBQqb21NfG_qfs0H7O7po5tnwMLJd_WlTRrhLWds)
- Ops Link now imports Orders!A1:AG1000.
- P&L Monthly wine cost of sales is now counted by **Invoice Date** (it was Order Date).
- FA Data refreshed from the FlowAccount trial balance for Dec 2026; Settings › FA Data Pulled At = 13/12/2026 00:40.
- December: revenue ฿3,366.36 (wine ฿3,216.36 + delivery ฿150), wine cost of sales ฿1,802, gross profit ฿1,564.36 (46.5%).

### Claude sales dashboard (https://claude.ai/artifact/YU3ccJFmwacJMXrjGGQb9j)
- Layout B ("By decision") chosen. It reads Orders, Inventory, Sales Forecast and the Inventory & Lot Plan tab live with each viewer's own Google access.
- Sections: on track vs plan; where to focus selling (channels, profit per bottle, customers); when to reorder (weeks of stock, next order to place, stock by wine).
- Three takeaways are rewritten every morning at 07:41 Bangkok by the scheduled task "Somjai sales dashboard: daily takeaways". It runs in the cloud.

## Assumptions to confirm
- **Lot 2 (360 bottles, Jan 2027) is treated as already ordered.** Its order date at the 169-day lead time has passed, so the dashboard points to Lot 3 instead: order by **13 Jan 2027**, 480 bottles, arriving Jul 2027.
- Pace for weeks of stock = the average forecast bottles for this month and the next two.

## Known open items
- Q-001 (channel targets) is still open in the Project Dashboard.
- Landed cost per bottle differs between the Landed Cost tabs (865.70 / 888.80) and Lots (901 / 924.10). Not resolved.
- Project Dashboard › Ops Link needs a one-time "Allow access" click (task T-023).
- The two scheduled PM reports need Gmail added to their connectors in the desktop app.

## Rules for other tools
- Don't type over formulas, or over the FA Data, Ops Link, Forecast Link, Ops Actuals or Inventory tabs.
- Changes to the Project Dashboard sheet and to memory.md files need Earth's approval (AGENTS.md rule 1).
