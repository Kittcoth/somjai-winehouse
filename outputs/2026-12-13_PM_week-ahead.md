# Somjai Winehouse: week ahead, 14–20 Dec 2026

Prepared by: Claude (Project Manager agent), scheduled Sunday run
As of: Sun 13 Dec 2026, 08:45 Bangkok
Sources: Google Sheet `Somjai - Project Dashboard` (Tasks, Decisions, Risks, Dashboard tabs, read 13 Dec 08:40); `Somjai - Finance` › VAT & WHT (filing deadlines only); `outputs/2026-12-13_CFO_data-sync.md`; open handovers H-001 and H-002. No previous PM wrap-up, nothing new in `inputs/` and no files in `reviews/` yet.
Nobody could be asked during this run, so assumptions are labelled.

## Decisions needed this week

| # | Decision or confirmation | Why now | Who |
| :--- | :--- | :--- | :--- |
| 1 | **Was Lot 2 payment 1 made, and was Lot 2 actually ordered?** Record the date (and send the amount to the CFO Assistant). | T-001 is **Late** (due 30 Nov). The CFO report *assumes* Lot 2 was ordered; nothing confirms it. Lot 2 arrival (T-004) depends on it. | Founders |
| 2 | **Who files the November VAT (ภ.พ.30) and WHT (ภ.ง.ด.3) returns, and are they done?** | ภ.ง.ด.3 for Nov: e-filing deadline **Tue 15 Dec** (paper was 7 Dec). ภ.พ.30 for Nov: paper **Tue 15 Dec**, e-filing **Wed 23 Dec**. The Finance tab shows WHT withheld since Aug with no payment recorded. | Founders / accountant |
| 3 | **Q-001: which channel targets are approved?** | Needed before the December close; it passes 7 days open on 19 Dec. | Founders |
| 4 | **Name owners** for at least the Lot 2, Lot 3 and tax-filing tasks (T-022). | 11 of 16 tasks have owner "TBD", including every import step. | Founders |

## Due this week (Mon 14 – Sun 20 Dec)

| Due | Item | Owner | Status / flag |
| :--- | :--- | :--- | :--- |
| Overdue (30 Nov) | T-001 Lot 2 payment milestone 1: confirm paid | TBD | **Late** |
| Overdue (13 Dec) | T-023 Click "Allow access" on the dashboard's Ops Link tab and Settings B7 | Earth | **Late from Mon**; dashboard still shows "Not connected" |
| Tue 15 Dec | ภ.ง.ด.3 (Nov) e-filing deadline | TBD (not in the register) | Unconfirmed |
| Tue 15 Dec | ภ.พ.30 (Nov) paper deadline (e-filing 23 Dec) | TBD (not in the register) | Unconfirmed |
| This week (proposed) | T-008 Ask supplier and forwarder for real lead times, so Lot 3 can be planned before its 13 Jan order date | TBD | No due date yet |
| This week | Q-001 channel targets | Founders | Open, 1 day old |
| Watch | H-001 Codex audit of December actuals; H-002 Gemini research on wine import taxes | Codex / Gemini | Open, no review yet |

## Next week and the 14-day window (to 27 Dec), payments and import steps

- **Wed 23 Dec:** ภ.พ.30 (Nov) e-filing deadline.
- **Thu 31 Dec (just outside 14 days):** T-002 Lot 2 payment milestone 2. Confirm amount and due date with the supplier this fortnight so the CFO Assistant can check cash. The register's date is a month-end assumption.
- **Thu 31 Dec:** R-03 trigger: no Lot 2 ETA by this date means Lot 2 is late.
- **Wed 13 Jan 2027:** T-005 Lot 3 order (480 bottles) and T-006 payment milestones. The date assumes Lot 1's 169-day lead time.
- No Lot 2 or Lot 3 shipping step is dated inside the 14 days, because none is documented.

## Milestones

| Milestone | Planned | Forecast | Status | Owner |
| :--- | :--- | :--- | :--- | :--- |
| Lot 2 payment 1 (T-001) | 30 Nov 2026 | Unknown | **Late** | TBD |
| Lot 2 payment 2 (T-002) | 31 Dec 2026 | Unconfirmed | On track (unconfirmed) | TBD |
| Lot 2 arrival, 360 bt (T-004) | 31 Jan 2027 | No ETA | **At risk**: dependency T-001 is late, and the order is assumed, not confirmed | TBD |
| Lot 3 order, 480 bt (T-005) | 13 Jan 2027 | Unconfirmed | On track (lead time not verified) | TBD |
| Lot 3 arrival (T-007) | 31 Jul 2027 | Unconfirmed | On track | TBD |

Blocked tasks: none. Open decisions older than 7 days: none (Q-001 raised 12 Dec). Tasks with no due date: 7 (T-008, T-010, T-012, T-013, T-020, T-021, T-022).

## Cash and stock alerts (from the CFO Assistant, 13 Dec, not recalculated)

- Next order to place: **Lot 3, 480 bottles, order by 13 Jan 2027** (assumes Lot 2 is already ordered).
- Landed cost per bottle differs between the Landed Cost tabs and Operations › Lots. Still unresolved.
- December figures changed on 12–13 Dec and are under independent review (H-001, Mode C). Don't rely on them for decisions until the Codex review is in.
- The latest CFO output has no cash-runway alert. The July 2027 cash trough (R-02) is untested.

## Top risks

| Risk | Score | Proposed action this week |
| :--- | :--- | :--- |
| R-01 Lot 3 ordered too late for July | 6 | Get lead times (T-008) and run `plan_import_lot` before Christmas |
| R-02 Cash shortfall around Lot 3 payments | 6 | Ask the CFO Assistant for `simulate_cash_runway` once the Lot 2/3 payment dates are confirmed |
| R-03 Lot 2 arrives after January | 4 | Confirm the order and payment 1 (Decision 1), then ask for an ETA |
| New: missed tax filings or WHT remittance | — | Confirm the Nov filings with the accountant by Tue 15 Dec |

## Changes since the last update

There is no previous PM report, so this is the baseline. From the 12–13 Dec CFO data sync: FlowAccount data was refreshed (pulled 13 Dec 00:40), so R-04 is clear this week; new data rules were set (DE SKU codes, sales counted by invoice date, delivery fees kept separate); Brassica Family added as a B2B customer; handovers H-001 (Codex) and H-002 (Gemini) were opened.

## Proposed updates (for approval; nothing has been changed)

**Tasks tab**
1. T-001: set the owner; once confirmed, set Status Done and record the paid date in Source / notes.
2. T-004: add the note "At risk: depends on T-001 (Late); Lot 2 order not confirmed" (the Flag column is a formula, so it can't be typed in).
3. T-023: new due date Mon 14 Dec 2026, or Done if the access has been allowed.
4. T-008: due date Fri 18 Dec 2026 (assumption: leaves time to plan Lot 3 before 13 Jan).
5. T-012: update the note to "FA Data pulled 13 Dec 2026 00:40"; due date Fri 18 Dec 2026 (assumption).
6. T-013: due date Thu 31 Dec 2026 (before the December close).
7. New T-014 "File ภ.พ.30 for Nov 2026", Compliance & finance, due 15 Dec 2026 (e-filing 23 Dec), owner to name.
8. New T-015 "File and pay ภ.ง.ด.3 for Nov 2026; confirm earlier WHT was remitted", Compliance & finance, due 15 Dec 2026, owner to name.
9. New T-016 "Close Codex review H-001 and resolve findings", Compliance & finance, owner Claude, due when the review lands (assumption: 18 Dec 2026).
10. New T-017 "Resolve landed cost per bottle difference (Landed Cost tabs vs Lots)", Compliance & finance, owner CFO Assistant, due 31 Dec 2026 (assumption).

**Decisions tab**
11. Log the five data rules Earth approved on 12–13 Dec as decisions D-004 to D-008: DE SKU codes; Lot 1 received 84/60/60 with a 40/30/30 sales mix; actual sales counted by invoice date; FlowAccount is the reference; delivery fees kept out of wine sales.

**Risks tab**
12. New R-05 "Tax filing or WHT remittance missed", Compliance & finance, Medium/Medium, trigger "No filing confirmation by each deadline".
13. R-03 note: "CFO data sync (13 Dec) assumes Lot 2 was ordered; unconfirmed."

**Project Manager memory.md**
14. Add the VAT and WHT filing deadlines (ภ.พ.30 on the 15th, e-filing +8 days; ภ.ง.ด.3/53 on the 7th, e-filing +8 days) under Key Milestones.

Dashboard: https://docs.google.com/spreadsheets/d/1d0OIOsS-2Gl6-T3raNwpwTWA28r8SZvN4sNjEzeZ09Y/edit
