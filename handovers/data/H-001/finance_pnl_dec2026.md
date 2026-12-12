# Somjai - Finance › P&L Monthly, Dec 2026 column (read 13 Dec 2026 ~01:35 Bangkok)

| Row | Line | Dec 2026 shown | Formula (column H) |
|---|---|---|---|
| 6 | Revenue (FA, ex VAT) | 3,366.36 | `=IF(COUNTIF('FA Data'!$A$2:$A$500,H$4)=0,"",SUMPRODUCT((LEFT('FA Data'!$B$2:$B$500,1)="4")*('FA Data'!$A$2:$A$500=H$4),'FA Data'!$F$2:$F$500))` |
| 7 | Wine COGS (from Operations) | 1,802.00 | `=IF(H$4>TODAY(),"",IFERROR(SUMIFS(INDEX('Ops Link'!$A$2:$AR,0,MATCH("COGS",'Ops Link'!$A$1:$AR$1,0)),INDEX('Ops Link'!$A$2:$AR,0,MATCH("Counts as Sale",'Ops Link'!$A$1:$AR$1,0)),1,INDEX('Ops Link'!$A$2:$AR,0,MATCH("Invoice Date",'Ops Link'!$A$1:$AR$1,0)),">="&H$4,INDEX('Ops Link'!$A$2:$AR,0,MATCH("Invoice Date",'Ops Link'!$A$1:$AR$1,0)),"<"&EDATE(H$4,1)),""))` |
| 8 | Other Cost of Sales (FA, 51xxx) | 0 | same pattern as row 6 with LEFT(code,2)="51" |
| 9 | Gross Profit | 1,564.36 | `=IF(H6="","",H6-N(H7)-H8)` |

- `FA Data` holds the FlowAccount trial balance per month (see flowaccount_trial_balance_dec2026.csv); column F = movement on the account's own side. H4 = 1 Dec 2026.
- `Ops Link` A1 = `=IMPORTRANGE(Settings!B5,"Orders!A1:AG1000")` (the Orders tab, see operations_orders.csv).
- Before 13 Dec the wine COGS row matched on "Order Date"; it now matches "Invoice Date" (decision: count actuals by FlowAccount invoice date).
