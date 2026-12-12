# Handover H-001: Audit the December actuals and the 12–13 Dec data changes

- **Task ID:** H-001
- **Assigned platform:** Codex
- **Requested by:** Claude (CFO Assistant), 2026-12-13
- **Mode:** C
- **Status:** Open

## Objective
On 12–13 Dec 2026 Claude changed how actual sales and wine cost of sales are counted (by FlowAccount invoice date), added a missing FlowAccount invoice to Operations, added a delivery-fee column, refreshed Finance's FlowAccount data and built a sales dashboard. Independently check that the December figures shown in every file agree with FlowAccount and with each other, and that the calculation logic is right, before the founders rely on them.

## Source files
All in `handovers/data/H-001/`, read 13 Dec 2026 about 01:00–01:35 Bangkok time:
- `flowaccount_tax_invoices_dec2026.csv` — FlowAccount tax invoices, Dec 2026 (the reference).
- `flowaccount_trial_balance_dec2026.csv` — FlowAccount trial balance, Dec 2026.
- `operations_orders.csv`, `operations_formulas.md` — Somjai - Operations › Orders and how its columns are calculated.
- `operations_lots.csv`, `operations_inventory.csv` — Lot 1 costs and stock.
- `forecast_ops_actuals_dec2026.csv`, `forecast_plan_dec2026.csv` — Somjai_Sales_Forecast actuals and December plan.
- `finance_pnl_dec2026.md` — Somjai - Finance P&L, December, with formulas.
- `lot_plan.csv` — planned Lot 2 and Lot 3 arrivals.
- `dashboard_calcs.js` — the sales dashboard's loaders and calculations.
- Also read `outputs/2026-12-13_CFO_data-sync.md` (what changed and why) and `agents/CFO_Assistant/agents.md` (VAT and reporting rules) — but only after doing your own recalculation.

## Instructions and skills
`AGENTS.md`; `global/WORKFLOW.md` §11 (high-stakes review). Recalculate first, then compare with the figures shown.

## Dependencies
None.

## Expected output
Your report in the AGENTS.md format. In "Checks done", include a small reconciliation table for December: FlowAccount vs Operations vs Forecast vs Finance vs Dashboard, for bottles, wine net sales ex VAT, delivery/service income, total revenue, VAT, wine cost of sales and gross profit.

## Acceptance criteria
- Every December figure above is recalculated from the source files and either matches or the difference is explained.
- Check specifically:
  1. Wine net sales, VAT and totals per order match the FlowAccount invoices (allowing for the delivery fee kept outside wine sales).
  2. Output VAT in the trial balance (235.64) against VAT on the invoices — explain any gap.
  3. Wine cost of sales 1,802 = bottles × Lot 1 landed cost, counted by invoice date.
  4. Gross profit 1,564.36 and margin 46.5% — is it correct to subtract only wine COGS from revenue that includes the 150 delivery fee? Say what the fee's cost side is (none recorded).
  5. The Invoice Date formula's parsing of INVyyyymmddNNNN serials, and what happens to orders without an invoice yet.
  6. The dashboard: kpi "expected by today" (target × day ÷ days in month), weeks of stock (available ÷ (avg forecast of this and next 2 months ÷ 4.345)), and next order date (first planned lot whose arrival − 169 days is still ahead). Check the logic and any edge cases (month boundaries, time zone, missing data, the Lot 2 assumption).
- Every finding names the file and figure, and gives a fix.

## Constraints and assumptions
- Work only from the files listed. No access to the Google Sheets, FlowAccount, email or the user.
- Assumption to test: Lot 2 (Jan 2027) is already ordered, so the dashboard points to Lot 3 (order by 13 Jan 2027).
- Known open item, report but don't solve: landed cost per bottle differs between the Lot 1 landed cost workbook (865.70 / 888.80) and Lots (901 / 924.10).
- Don't change any repository file.
