# Somjai Winehouse: weekly wrap-up, week ending Fri 25 Dec 2026

Prepared by: Claude (Project Manager agent), scheduled Friday run
As of: Fri 25 Dec 2026, 14:45 Bangkok
Sources: Google Sheet `Somjai - Project Dashboard` (Tasks, Decisions, Risks, Dashboard tabs, read 25 Dec 14:40); `Somjai - Finance` › Settings (FA Data Pulled At only); `Somjai - Operations` › Orders (order dates and bottles only, no amounts); `outputs/2026-12-20_PM_week-ahead.md`; `outputs/2026-12-18_PM_weekly-wrapup.md`; `outputs/2026-12-13_CFO_data-sync.md` (latest CFO Assistant output); `reviews/`; GitHub Actions run history. Nothing new in `inputs/` or `reviews/` this week; no new CFO output.
Nobody could be asked during this run, so assumptions are labelled.

## Decisions needed

| # | Decision or confirmation | Why now | Who |
| :--- | :--- | :--- | :--- |
| 1 | **Was the Nov VAT return (ภ.พ.30) filed by Wed 23 Dec? Was the Nov WHT (ภ.ง.ด.3) filed?** If not, who late-files them? | Both deadlines have now passed (ภ.ง.ด.3 15 Dec, ภ.พ.30 e-filing 23 Dec). Nothing in the register or Finance shows a filing. Late filing carries penalties and surcharges *(confirm amounts with the accountant)*. | Founders / accountant |
| 2 | **Was Lot 2 ordered and payment 1 made? Is payment 2 going out by Wed 30 Dec?** | T-001 is **Late** (25 days). T-002 is due Thu 31 Dec, a public holiday, so the working deadline is **Wed 30 Dec** *(assumption)*. CFO Assistant must confirm the amount and cash cover first. | Founders |
| 3 | **Q-001: which channel targets are approved?** | Open **13 days** (raised 12 Dec), well past the 7-day limit. Needed for the December close starting next week. | Founders |
| 4 | **Name owners** for the Lot 2, Lot 3 and tax tasks (T-022). | Still 11 of 16 tasks "TBD", including payment 2 (6 days) and the Lot 3 order (19 days). | Founders |
| 5 | **Fix or pause the Codex/Gemini handover automation?** | No run at all since 13 Dec (last 4 failed). H-001 (Mode C audit of December actuals) cannot run, so the December close will go unreviewed. | Earth |

## What got done this week

- Nothing marked Done in the register (0 of 16 tasks, 0%). No register edits; none of the proposed updates from 13, 18 or 20 Dec applied.
- Sales: 1 new order in Operations — **20 Dec, Northstar, B2C, 3 bottles** (1 Blanc, 2 Orange). An order dated 14 Dec (B2C, 1 Orange) also now appears; earlier reports did not list it, so it was entered after 18 Dec *(assumption)*.

## What slipped

| Item | Was due | Owner | Flag |
| :--- | :--- | :--- | :--- |
| T-001 Lot 2 payment 1: confirm paid | 30 Nov | TBD | **Late** (25 days) |
| T-023 Allow the Ops Link connection | 13 Dec | Earth | **Late** (12 days); Dashboard still "Not connected" |
| ภ.พ.30 Nov e-filing *(not in register)* | 23 Dec | TBD | **Late, unconfirmed** |
| ภ.ง.ด.3 Nov *(not in register)* | 15 Dec | TBD | **Late, unconfirmed** |
| FA Data refresh (proposed for Mon 21 Dec) | 21 Dec | TBD | Not done; data from 13 Dec 00:40 is **12 days old** |
| Lot 2 ETA request / lead times (T-008) | this week | TBD | No sign of either |

## What's blocked

No task is marked Blocked. Stalled in practice: **H-001** (Codex audit) and **H-002** (Gemini tax research) — handover workflow broken since 13 Dec.

## Milestones

| Milestone | Planned | Forecast | Status | Owner |
| :--- | :--- | :--- | :--- | :--- |
| Lot 2 payment 1 (T-001) | 30 Nov 2026 | Unknown | **Late** | TBD |
| Lot 2 payment 2 (T-002) | 31 Dec 2026 | Unconfirmed (pay by 30 Dec) | **At risk**: due in 6 days, depends on T-001 (Late) | TBD |
| Lot 2 arrival, 360 bt (T-004) | 31 Jan 2027 | No ETA | **At risk**: depends on T-001 (Late) | TBD |
| Lot 3 order, 480 bt (T-005) | 13 Jan 2027 | Unconfirmed | On track (lead time not verified) | TBD |
| Lot 3 arrival (T-007) | 31 Jul 2027 | Unconfirmed | On track | TBD |

Register checks (Dashboard, 25 Dec): 16 tasks, 0 Done, Late 2 (T-001, T-023), At risk 1 (T-002; T-004 also At risk by dependency), Blocked 0. Owner missing 11 (T-001 to T-012). No due date 7 (T-008, T-010, T-012, T-013, T-020, T-021, T-022). Open decisions 1 (Q-001, 13 days — flagged).

## Coming up (to 15 Jan)

- **Wed 30 Dec:** working deadline for T-002 payment 2. **Thu 31 Dec:** R-03 trigger (no Lot 2 ETA = Lot 2 late). 31 Dec–1 Jan public holidays.
- **From 2 Jan:** December close — needs fresh FA Data, Q-001 answered, ideally H-001.
- **Thu 7 Jan:** ภ.ง.ด.3 Dec (paper). **Tue 13 Jan:** T-005 Lot 3 order and T-006 payment milestones. **Thu 15 Jan:** ภ.พ.30 Dec (paper; not nil — Finance shows December sales).

## Cash and stock alerts (CFO Assistant, 13 Dec — not recalculated)

- Next order to place: **Lot 3, 480 bottles, by 13 Jan 2027** (assumes Lot 2 already ordered — Decision 2).
- Landed cost per bottle still differs between the Landed Cost tabs and Operations › Lots. Unresolved.
- No cash-runway check yet for Lot 2 payment 2 or the July 2027 trough (R-02). December figures unreviewed.
- No CFO output for 12 days; finance data stale (R-04).

## Top risks

| Risk | Score | Proposed action |
| :--- | :--- | :--- |
| R-01 Lot 3 ordered too late for July | 6 | Get lead times (T-008) by 31 Dec, then run `plan_import_lot` before 13 Jan |
| R-02 Cash shortfall around Lot 3 payments | 6 | CFO `simulate_cash_runway` once Lot 2/3 payment dates are confirmed |
| R-03 Lot 2 arrives after January | 4 | Ask supplier for ETA before 31 Dec trigger |
| R-04 Stale accounting data | 4 | **Triggered** (12 days): refresh FA Data first working day next week |
| New: Nov tax filings missed | — | Confirm both Nov returns with the accountant on Mon 28 Dec |

## Changes since the last update (Sun 20 Dec)

- ภ.พ.30 Nov e-filing deadline (23 Dec) passed, unconfirmed.
- T-001 now 25 days late, T-023 12 days late; Q-001 at 13 days; FA Data 12 days old.
- 1 new order (20 Dec). No register edits, no new inputs, reviews, CFO output or workflow runs.

## Unresolved reviews

- `reviews/2026-12-13_gemini_H-002.md` — "Gemini run failed"; H-002 (Thai wine import taxes) has no result.
- H-001 (Codex, Mode C) — no review file at all.

## Proposed updates (for approval; nothing has been changed)

Earlier proposals from 13, 18 and 20 Dec still stand. New or changed:

**Tasks tab**
1. New T-026 "File / late-file ภ.พ.30 and ภ.ง.ด.3 for Nov 2026", Compliance & finance, owner to name, due Mon 28 Dec 2026, next action "Confirm status with the accountant".
2. New T-027 "File ภ.ง.ด.3 Dec 2026 (7 Jan paper) and ภ.พ.30 Dec 2026 (15 Jan paper)", Compliance & finance, owner to name, due 7 Jan 2027.
3. T-002: due date stays 31 Dec; Next action "Pay by Wed 30 Dec (31 Dec–1 Jan holidays); CFO Assistant confirms amount and cash" *(repeat)*.
4. T-024 (proposed 20 Dec) FA Data refresh: move due date to Mon 28 Dec 2026.
5. T-008: due date Wed 30 Dec 2026 (needed before the 13 Jan Lot 3 order).

**Decisions tab**
6. Q-001: Needed by = 31 Dec 2026 *(repeat)*.

**Risks tab**
7. R-04: Status Proposed → Triggered *(repeat)*.
8. New R-05 "Tax return filed late or WHT not remitted", Compliance & finance, Likelihood High, Impact Medium, owner to name, mitigation "Accountant confirms each month's filings by the 10th", trigger "No filing record by the deadline".

Dashboard: https://docs.google.com/spreadsheets/d/1d0OIOsS-2Gl6-T3raNwpwTWA28r8SZvN4sNjEzeZ09Y/edit
