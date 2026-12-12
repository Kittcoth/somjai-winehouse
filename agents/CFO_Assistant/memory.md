# MEMORY.md — Somjai Winehouse Business & Financial Context

This is the original November 2026–December 2027 planning snapshot. Use the approved workbook for current assumptions and source records for actuals. Dates, balances, and milestone status below require verification before use in a decision.

## Company Overview
- **Company Name:** Somjai Winehouse Co., Ltd. (บริษัท สมใจ ไวน์เฮาส์ จำกัด)
- **Location & Tax Status:** Bangkok, Thailand | VAT-registered entity. Original model uses 7%. Confirm the applicable rate and treatment for the period.
- **Initial Capital / Starting Cash (Oct 2026):** 250,000.00 THB
- **Core Product Portfolio (Lot 1 = 204 Bottles received 16 Nov 2026):**
  1. `DE-CDT-OR-22-75` Carrousel de Tête Orange Vol.3 — planned sales mix **40%**; **84 bottles** received in Lot 1
  2. `DE-CDT-WH-23-75` Carrousel de Tête Blanc 23 — planned sales mix **30%**; **60 bottles** received in Lot 1
  3. `DE-CDT-RD-23-75` Carrousel de Tête Rouge Portugieser 23 — planned sales mix **30%**; **60 bottles** received in Lot 1
- **The planned sales mix stays 40/30/30** (founder decision, 13 Dec 2026) even though Lot 1 arrived as 84/60/60 (41/29/29). Use actual lot quantities for stock and COGS; use 40/30/30 only for the forecast.

## Agreed data rules (decided 13 Dec 2026)
- **SKU codes:** the DE- codes above are the only SKU system. They match the FlowAccount product codes, Somjai - Operations (all tabs) and Somjai_Sales_Forecast. The old CDT_001/002/003 codes are retired.
- **When a sale counts as actual:** by its **FlowAccount tax invoice date**. Operations › Orders › `Invoice Date` (last column) is read from the invoice number (INVyyyymmdd####). Orders without an FA invoice are not yet actual sales.
- **FlowAccount is connected** in Claude: read invoices, products, P&L and aging directly from it rather than from exports.

## Unit Economics & Landed Cost (Synced from `Landed Cost` Rows 11–14)
| SKU | Mix | Landed Cost (Excl. VAT) | Input VAT in original model | Landed Cost (After VAT) |
| :--- | :---: | :---: | :---: | :---: |
| **N.V. Orange Vol.3** | 40% | 924.10 THB | 60.89 THB | 984.99 THB |
| **2023 Blanc** | 30% | 901.00 THB | 60.89 THB | 961.89 THB |
| **2023 Rouge** | 30% | 901.00 THB | 60.89 THB | 961.89 THB |
| **Weighted Average** | **100%** | **910.24 THB** | **60.89 THB** | **971.13 THB** |

## Channel Pricing & Planning Targets (Excl. VAT)
- **Target Channel Mix:** **50%–55% B2B** | **30% B2C (LINE OA)** | **10%–15% Direct Distributor (Optimum Cap)**
  - *Note:* Distributor allocation is capped at **10%–15%** (20–30 bottles from Lot 1; 6–9 bottles/month) on **COD / 0-day credit terms** to preserve blended Gross Margin (~37.7%–38.6%) and avoid eroding B2C profits.
- **Selling Prices (Excl. VAT):**
  - **B2C (LINE OA):** Orange `1,859.81 THB` | Blanc/Rouge `1,766.36 THB` (Weighted Avg: `1,803.74 THB`)
  - **B2B (Restaurants/Hotels):** Orange `1,350.00 THB` | Blanc/Rouge `1,300.00 THB` (Weighted Avg: `1,320.00 THB`)
  - **Direct Distributor (0% GP):** Orange `1,350.00 THB` | Blanc/Rouge `1,250.00 THB` (Weighted Avg: `1,290.00 THB`)

The original distributor label was “0% GP.” The prices and costs above imply about 31.5% gross margin on Orange and 27.9% on Blanc and Rouge before channel expenses. Confirm whether separate commercial terms explain the label. Select channel shares that total 100% and verify distributor caps and COD terms against the approved plan.

## Operating Expenses (OPEX — Synced from `Assumptions`)
- **Fixed Operating Costs (Recurring Months Jan–Nov):** **5,850.45 THB/month**
  - Warehouse/Storage Rent: `1,000.00 THB/mo`
  - Accounting Software: `300.00 THB/mo`
  - Liquor License (Amortized 7,700/yr): `641.67 THB/mo`
  - Tasting Samples (3 bottles/mo avg): `2,908.78 THB/mo`
  - Travel & Document Courier: `1,000.00 THB/mo`
  - Phone/Internet, Accounting Firm, Insurance, Marketing Ads, Bank Fees: `0.00 THB/mo` (update when activated)
- **Annual Audit Fee (Paid in December):** **15,000.00 THB/year** (Amortized equivalent: `1,250.00 THB/mo` -> Total Amortized Fixed OPEX = `7,100.45 THB/mo`)
- **Variable Operating Costs (Per Bottle Sold):** **30.00 THB/bottle** (Packaging, box, bubble wrap)

## Inventory & Lot Replenishment Plan (14-Month Horizon: Nov 2026 – Dec 2027)
- **Forecast volume to reconcile:** The original snapshot lists 45 bottles in November 2026, 3% monthly growth, and a total of 840 bottles. Applying 3% growth to the unrounded series and rounding each month separately gives 768 bottles. Check the approved monthly forecast for overrides or a different calculation before using either total.
- **Lot Schedule:**
  - **Lot 1 (Arrived Nov 2026):** `204 bottles` (Original snapshot records payment from initial capital. Verify against the bank and opening cash balance).
  - **Lot 2 (Arrives Jan 2027):** `360 bottles` (After-VAT cost: `349,606.80 THB`; split milestone payments across Nov-26, Dec-26, Jan-27).
  - **Lot 3 (Arrives Jul 2027):** `480 bottles` (After-VAT cost: `466,142.40 THB`; original plan flags July as a potential cash trough and assumes split payments).
  - **Target Ending Inventory (Dec 2027):** `204 bottles` buffer for Q1 2028. Reconcile the target by SKU using receipts, sales, samples, and other stock movements.

## Other assumptions to verify

- The original landed-cost average uses the 40:30:30 planning mix. Use actual SKU counts and the approved costing method for actual stock and COGS.
- Lot 2 and Lot 3 amounts are original planning estimates. Refresh them from their own quotes, invoices, FX assumptions, and milestone schedules.
- The tasting-sample allowance is a planning expense. Verify sample usage and inventory cost separately from supplier cash payments.

## Live working files (Google Sheets)

Open these by ID, not by searching for the name. Connected 2026-12-12.

| File | ID | Use for |
| :--- | :--- | :--- |
| `Somjai - Finance` | `13iSLBQqb21NfG_qfs0H7O7po5tnwMLJd_WlTRrhLWds` | Actual P&L, cash, AR/AP ageing, VAT & WHT from FlowAccount |
| `Somjai - Operations` | `1_mUZsqKW0SSp6D2hpvzh47KTeupPYGlUGV0cOuyqWo4` | Orders, customers, lots, stock movements, inventory, sales dashboard |
| `Somjai_Sales_Forecast` | `1PS98YQXjptCRYtEvukqp5ayKm0_4o3QIQUchY5Bh9SY` | Approved plan and forecast cash flow |
| `Somjai_Lot1_Landed_Cost` | `19RpQb6K71DG0dl1rr2LRkoLIZSO9-6ElGc8tV3f7O3w` | Lot 1 landed cost, operating costs, pricing |

### Somjai - Finance
- **Tabs:** `Dashboard` (report-month key numbers + automatic checks), `P&L Monthly` (Jul 2026–Dec 2027, actual vs forecast and variance), `Cash Position` (cash per bank account, AR/AP by age, tax liabilities), `Cashflow` (bank in/out vs forecast), `VAT & WHT` (ภ.พ.30, ภ.ง.ด.3/53 with filing deadlines), `Settings`, `FA Data` (raw FlowAccount pull — do not edit), `Ops Link` / `Forecast Link` (IMPORTRANGE — do not edit).
- **Book of record:** FlowAccount (FA). `FA Data` is not live; it is refreshed on request and stamped in `Settings` → "FA Data Pulled At". First month in FA: Jul 2026.
- **Report month:** `Settings` → "Report Month" controls what `Dashboard` shows.
- **Wine COGS:** FA does not track wine stock on the current package. Wine cost of sales comes from `Somjai - Operations` (cost per lot); the accountant posts a COGS adjustment in FA at period close. "Net Profit (Management)" includes wine COGS; "Net Profit as in FA" does not.
- **FA account codes (from `Settings`):** bank 11122.01 (KBank); claimable input VAT 17111, 17112; undue input VAT 17113; output VAT 27111; WHT payable 27123 (ภ.ง.ด.3), 27124 (ภ.ง.ด.53); share capital 31110.

### Somjai - Operations
- **Tabs:** `Settings` (dropdowns, channel targets, VAT rate, consignment commission, low-stock alert — owner only), `Wines` (SKU matches FA product code), `Price List`, `Lots` (qty received and landed cost per bottle, per wine per lot), `Customers` (CRM), `Orders` (one row per wine per order), `Stock Movements` (tastings, breakage, gifts, consignment transfers, count adjustments), `Inventory` and `Sales Dashboard` (calculated — do not type).
- **Orders key columns:** Order ID, Order Date, Customer, Channel, SKU, Lot ID, Qty, Line Total (incl./ex VAT), VAT, Cost/Bottle, COGS, Gross Profit, Consignment Fee, Payment Status, Payment Date, Order Status, FA Invoice No., Month, Counts as Sale, Invoice Date (last column, calculated).
- **Order workflow:** Confirmed → FA tax invoice issued (invoice no. written back) → Delivered → payment recorded in FA → Paid.
- **Settings values (as of 2026-12-12):** VAT 7%; consignment partner commission 20%; low-stock alert 12 bottles per wine.

### Channel targets — discrepancy to resolve
`Somjai - Operations` → `Settings` sets **B2B 50% / B2C 30% / Consignment 20% / Distributor –**. The original plan above sets 50–55% B2B / 30% B2C / 10–15% Direct Distributor, with no consignment channel. Ask the founders which is approved before using channel targets in a variance or pricing analysis, and model the 20% consignment commission where consignment applies.

### Other workbook tabs
- `Somjai_Sales_Forecast`: `Assumptions`, `Sales Forecast`, `Forecast Scenario 1`, `Inventory & Lot Plan`, `Cash Flow`, `Cash flow Sales forcast 1`
- `Somjai_Lot1_Landed_Cost`: `Landed Cost`, `Pricing`, `Inputs`, `Hillebrand`, `Import Tax`, `Operating Costs` (tab list checked 2026-12-12; `Inputs`, `Hillebrand` and `Import Tax` hold the cost inputs, freight and import-tax workings behind `Landed Cost` — read them when costing a new lot)
