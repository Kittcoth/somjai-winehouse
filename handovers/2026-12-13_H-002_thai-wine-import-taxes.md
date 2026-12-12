# Handover H-002: Current Thai taxes and duties on imported wine

- **Task ID:** H-002
- **Assigned platform:** Gemini
- **Requested by:** Claude (CFO Assistant), 2026-12-13
- **Mode:** B
- **Status:** Open

## Objective
Somjai Winehouse imports still wine from Germany (EU) into Thailand in lots of a few hundred 750 ml bottles. The landed cost model needs the tax rates that apply now. Find the current rates and how each is calculated, from official or reliable sources, and flag any change announced for 2027.

## Source files
- `agents/CFO_Assistant/memory.md` — read only the landed cost and Lot 1 sections, to see which taxes the model already includes.

## Instructions and skills
`GEMINI.md`.

## Dependencies
None.

## Expected output
Your report in the GEMINI.md format, with a table: tax (customs import duty, excise tax, local/interior tax, Health Promotion Fund and other levies, VAT), rate, basis it is calculated on, legal source and date, and whether it changed in 2025–2026 or is due to change in 2027. Say whether the EU–Thailand FTA affects wine duty yet.

## Acceptance criteria
- Every rate has a cited source with its date; official Thai government sources (Customs Department, Excise Department, Revenue Department, Royal Gazette) preferred.
- Where sources disagree or a rate can't be confirmed, say so.
- Note any difference from what `agents/CFO_Assistant/memory.md` assumes.

## Constraints and assumptions
- Still wine, under 15% alcohol, 750 ml bottles, imported from Germany.
- Don't put company figures into web searches. Don't change any repository file.
