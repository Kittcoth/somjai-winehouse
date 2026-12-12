# Somjai - Operations › Orders: how the calculated columns work (13 Dec 2026)

- **Invoice Date (AF):** `=ARRAYFORMULA(IF(LEN(AA2:AA)<15,"",IFERROR(DATE(VALUE(MID(AA2:AA,4,4)),VALUE(MID(AA2:AA,8,2)),VALUE(MID(AA2:AA,10,2))),"")))` — reads the date from the FlowAccount invoice number INVyyyymmddNNNN.
- (Described by Claude, not copied from the sheet; check against the numbers in operations_orders.csv.)
- **Unit Price (ex VAT):** from the Price List by Price Tier Applied (override if set), unless a Special Price is given.
- **Line Total (ex VAT)** = Qty × Unit Price − Line Discount. **VAT** = 7% of that. **Line Total (incl. VAT)** = sum.
- **Cost / Bottle:** Lots › Landed Cost / Bottle (ex VAT) for the order's Lot ID and SKU. **COGS** = Qty × Cost / Bottle.
- **Gross Profit** = Line Total (ex VAT) − COGS. **Profit after Fee** = Gross Profit − Consignment Fee.
- **Counts as Sale** = 1 when the order line is a sale (not cancelled/sample).
- **Delivery Fee (ex VAT) (AG):** typed in from the FlowAccount invoice; not wine revenue.
