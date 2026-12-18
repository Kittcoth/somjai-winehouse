# Somjai Winehouse: weekly wrap-up, week ending Fri 18 Dec 2026

Prepared by: Claude (Project Manager agent), scheduled Friday run
As of: Fri 18 Dec 2026, 14:45 Bangkok
Sources: Google Sheet `Somjai - Project Dashboard` (Tasks, Decisions, Risks, Dashboard tabs, read 18 Dec 14:40); `Somjai - Finance` › Settings and VAT & WHT (deadlines and dates only); `Somjai - Operations` › Orders; `outputs/2026-12-13_PM_week-ahead.md`; `outputs/2026-12-13_CFO_data-sync.md`; `reviews/`; GitHub Actions run history. Nothing new in `inputs/`. No new CFO Assistant output since 13 Dec.
Nobody could be asked during this run, so assumptions are labelled.

## Decisions needed

| # | Decision or confirmation | Why now | Who |
| :--- | :--- | :--- | :--- |
| 1 | **Were the November WHT (ภ.ง.ด.3) and VAT (ภ.พ.30) returns filed?** If not, who files them? | ภ.ง.ด.3 e-filing deadline was **Tue 15 Dec**: passed, no filing or payment is recorded in Finance. ภ.พ.30 (Nov) e-filing deadline is **Wed 23 Dec** (a nil return still has to be filed — assumption, confirm with the accountant). | Founders / accountant |
| 2 | **Was Lot 2 ordered and payment 1 made?** | T-001 is **Late** (due 30 Nov, now 18 days). Lot 2 arrival and the Lot 3 order date both rest on this assumption. | Founders |
| 3 | **Q-001: which channel targets are approved?** | Open since 12 Dec; **over 7 days from tomorrow (19 Dec)**. Needed before the December close. | Founders |
| 4 | **Name owners** for the Lot 2, Lot 3 and tax tasks (T-022). | Still 11 of 16 tasks with owner "TBD". | Founders |
| 5 | **Fix or pause the Codex/Gemini handover automation?** | Every handover run since 12 Dec failed. The Codex audit of December actuals (H-001, Mode C) has not run, so the December figures are still unreviewed. | Earth |

## What got done this week

Nothing was marked Done in the register (0 of 16 tasks complete). No new orders in Operations since 11 Dec. None of the 14 updates proposed on Sunday have been applied yet.

## What slipped

| Item | Was due | Owner | Flag |
| :--- | :--- | :--- | :--- |
| T-001 Lot 2 payment 1: confirm paid | 30 Nov | TBD | **Late** (18 days) |
| T-023 Allow the Ops Link connection | 13 Dec | Earth | **Late** (5 days); Dashboard still shows "Not connected" |
| ภ.ง.ด.3 (Nov) e-filing *(not in the register)* | 15 Dec | TBD | **Late, unconfirmed** |
| ภ.พ.30 (Nov) paper deadline *(not in the register)* | 15 Dec | TBD | Paper missed; e-filing still open to 23 Dec |
| T-008 Get real import lead times (proposed for 18 Dec) | no due date | TBD | Not started; Lot 3 order date (13 Jan) still unverified |

## What's blocked

No task is marked Blocked. In practice stalled: **H-001** (Codex audit) and **H-002** (Gemini tax research) — the GitHub workflow failed on every run (last attempt 13 Dec). `reviews/2026-12-13_gemini_H-002.md` only says "Gemini run failed"; no Codex review exists.

## Milestones

| Milestone | Planned | Forecast | Status | Owner |
| :--- | :--- | :--- | :--- | :--- |
| Lot 2 payment 1 (T-001) | 30 Nov 2026 | Unknown | **Late** | TBD |
| Lot 2 payment 2 (T-002) | 31 Dec 2026 | Unconfirmed | On track (unconfirmed) | TBD |
| Lot 2 arrival, 360 bt (T-004) | 31 Jan 2027 | No ETA | **At risk**: depends on T-001 (Late) | TBD |
| Lot 3 order, 480 bt (T-005) | 13 Jan 2027 | Unconfirmed | On track (lead time not verified) | TBD |
| Lot 3 arrival (T-007) | 31 Jul 2027 | Unconfirmed | On track | TBD |

Register checks: Late 2 (T-001, T-023); Blocked 0; open decisions 1 (Q-001, 6 days). Owner missing: 11 (T-001 to T-012). No due date: 7 (T-008, T-010, T-012, T-013, T-020, T-021, T-022).

## Coming up (to 31 Dec)

- **Sun 20 Dec:** FlowAccount data in Finance turns 7 days old (pulled 13 Dec 00:40) — R-04 trigger. Refresh before the December close.
- **Wed 23 Dec:** ภ.พ.30 (Nov) e-filing deadline.
- **Thu 31 Dec:** T-002 Lot 2 payment 2; R-03 trigger (no Lot 2 ETA = Lot 2 late).

## Cash and stock alerts (CFO Assistant, 13 Dec — not recalculated)

- Next order to place: **Lot 3, 480 bottles, order by 13 Jan 2027** (assumes Lot 2 already ordered).
- Landed cost per bottle still differs between the Landed Cost tabs and Operations › Lots.
- December figures are unreviewed (H-001 has not run). Don't rely on them for decisions yet.
- No cash-runway check yet for the July 2027 trough (R-02).

## Top risks

| Risk | Score | Proposed action |
| :--- | :--- | :--- |
| R-01 Lot 3 ordered too late for July | 6 | Get lead times (T-008) before 31 Dec; then run `plan_import_lot` |
| R-02 Cash shortfall around Lot 3 payments | 6 | CFO Assistant `simulate_cash_runway` once Lot 2/3 payment dates are confirmed |
| R-03 Lot 2 arrives after January | 4 | Answer Decision 2, then ask the supplier for an ETA |
| R-04 Stale accounting data | 4 | Trigger hits 20 Dec: refresh FA Data early next week |
| New: tax filing or WHT remittance missed | — | Confirm Nov filings with the accountant now |

## Changes since the last update (Sun 13 Dec)

- T-023 moved from due to **Late**; Nov ภ.ง.ด.3 deadline passed unconfirmed.
- Handover automation: four more failed runs on 13 Dec; no reviews produced.
- No register edits, no new orders, no new inputs, no new CFO output.

## Unresolved reviews

- `reviews/2026-12-13_gemini_H-002.md` — run failed; H-002 (Thai wine import taxes) has no result. Unresolved.
- H-001 (Codex, Mode C) — no review file at all. Unresolved.

## Proposed updates (for approval; nothing has been changed)

All 14 proposals from the Sunday 13 Dec report still stand (see `outputs/2026-12-13_PM_week-ahead.md`). Changes to them, and new ones:

**Tasks tab**
1. T-023: new due date Mon 21 Dec 2026, or Done if access has been allowed.
2. T-008: due date Thu 31 Dec 2026 (assumption: replaces Sunday's proposed 18 Dec; still leaves time before the 13 Jan Lot 3 order).
3. New T-014 "File ภ.พ.30 for Nov 2026", Compliance & finance, due 23 Dec 2026 (e-filing), owner to name.
4. New T-015 "File and pay ภ.ง.ด.3 for Nov 2026 (deadline 15 Dec passed); confirm earlier WHT was remitted", Compliance & finance, due 23 Dec 2026 (assumption), owner to name.
5. New T-016 "Fix the handover workflow and rerun H-001 and H-002", Agent setup, owner Earth, due 24 Dec 2026 (assumption).
6. New T-018 "File ภ.ง.ด.3 for Dec 2026" due 7 Jan 2027 (e-filing 15 Jan) and "File ภ.พ.30 for Dec 2026" due 15 Jan 2027 (e-filing 23 Jan), owner to name.

**Risks tab**
7. New R-05 "Tax filing or WHT remittance missed", Compliance & finance, Medium/Medium, trigger "No filing confirmation by each deadline". Note: Nov ภ.ง.ด.3 deadline already passed unconfirmed.

Dashboard: https://docs.google.com/spreadsheets/d/1d0OIOsS-2Gl6-T3raNwpwTWA28r8SZvN4sNjEzeZ09Y/edit
