# Somjai Winehouse: week ahead, Mon 21 – Sun 27 Dec 2026

Prepared by: Claude (Project Manager agent), scheduled Sunday run
As of: Sun 20 Dec 2026, Bangkok
Sources: Google Sheet `Somjai - Project Dashboard` (Tasks, Decisions, Risks, Dashboard tabs, read 20 Dec); `Somjai - Finance` › Settings and VAT & WHT (dates and filing status only, no amounts); `Somjai - Operations` › Orders; `outputs/2026-12-18_PM_weekly-wrapup.md`; `outputs/2026-12-13_CFO_data-sync.md` (latest CFO Assistant output); GitHub Actions run history. Nothing new in `inputs/` or `reviews/` since Friday.
Nobody could be asked during this run, so assumptions are labelled.

## Decisions needed this week

| # | Decision or confirmation | Why this week | Who |
| :--- | :--- | :--- | :--- |
| 1 | **File the Nov VAT return (ภ.พ.30) by Wed 23 Dec, and confirm whether the Nov WHT (ภ.ง.ด.3) was filed.** Who files them? | ภ.พ.30 e-filing deadline is **Wed 23 Dec**. Finance shows no Nov VAT activity, so it is likely a nil return, which still has to be filed *(assumption; confirm with the accountant)*. ภ.ง.ด.3 deadline (15 Dec) has passed; Finance still records no WHT paid to the Revenue Dept for any month since Aug. | Founders / accountant |
| 2 | **Was Lot 2 ordered and payment 1 made?** | T-001 is **Late** (20 days). It decides whether payment 2 is due on 31 Dec and whether Lot 2 can arrive in January. | Founders |
| 3 | **Q-001: which channel targets are approved?** | Open **8 days** (raised 12 Dec), past the 7-day limit. Needed before the December close. | Founders |
| 4 | **Name owners** for the Lot 2, Lot 3 and tax tasks (T-022). | 11 of 16 tasks still "TBD"; payment 2 and the Lot 3 order are both inside the next 4 weeks. | Founders |
| 5 | **Fix or pause the Codex/Gemini handover automation?** | No successful run since 12 Dec (last 4 runs failed 13 Dec). H-001 (Mode C audit of December actuals) has not run, so December figures stay unreviewed going into the close. | Earth |

## Due this week (21–27 Dec)

| When | Item | Owner | Status |
| :--- | :--- | :--- | :--- |
| Mon 21 | T-023 Allow the Ops Link connection (Ops Link tab + Settings B7) | Earth | **Late** (due 13 Dec) |
| Mon 21 | Refresh FA Data in Finance (last pulled 13 Dec 00:40, now 7 days old: R-04 trigger hit) | TBD (CFO Assistant on request) | Not started |
| Wed 23 | File ภ.พ.30 Nov 2026 (e-filing) *(not yet in the register)* | TBD | Unconfirmed |
| Wed 23 | Confirm / late-file ภ.ง.ด.3 Nov 2026 *(not yet in the register)* | TBD | **Late, unconfirmed** |
| This week | Answer T-001: Lot 2 payment 1 paid? date? | TBD | **Late** (due 30 Nov) |
| This week | Ask supplier for Lot 2 ETA (avoid R-03 trigger on 31 Dec) | TBD | Not started |
| This week | Ask supplier and forwarder for lead times (T-008), needed before the 13 Jan Lot 3 order | TBD | Not started, no due date |

## Next week and the 14-day window (to Sun 3 Jan)

- **Thu 31 Dec — T-002 Lot 2 payment 2** (owner TBD, amount unconfirmed). 31 Dec and 1 Jan are Thai public holidays, so plan to pay by **Wed 30 Dec** *(assumption: bank transfer to supplier needs a business day)*. CFO Assistant to confirm the amount and that cash covers it.
- **Thu 31 Dec — R-03 trigger:** no Lot 2 ETA by then means Lot 2 is treated as late.
- **December close** begins after 31 Dec: needs fresh FA Data, Q-001 answered and ideally the H-001 audit.
- Just beyond 14 days: Wed 7 Jan ภ.ง.ด.3 Dec (paper); **Tue 13 Jan T-005 Lot 3 order (480 bt) and T-006 payment milestones**; Thu 15 Jan ภ.พ.30 Dec (paper; Finance shows output VAT in Dec, so this one is not nil).

## Milestones

| Milestone | Planned | Forecast | Status | Owner |
| :--- | :--- | :--- | :--- | :--- |
| Lot 2 payment 1 (T-001) | 30 Nov 2026 | Unknown | **Late** | TBD |
| Lot 2 payment 2 (T-002) | 31 Dec 2026 | Unconfirmed | **At risk**: due in 11 days, depends on T-001 (Late), holiday falls on the due date | TBD |
| Lot 2 arrival, 360 bt (T-004) | 31 Jan 2027 | No ETA | **At risk**: depends on T-001 (Late) | TBD |
| Lot 3 order, 480 bt (T-005) | 13 Jan 2027 | Unconfirmed | On track (lead time not verified) | TBD |
| Lot 3 arrival (T-007) | 31 Jul 2027 | Unconfirmed | On track | TBD |

Register checks (Dashboard, 20 Dec): 16 tasks, 0 Done, Late 2 (T-001, T-023), Blocked 0, owner missing 11, no due date 7. Open decisions: 1 (Q-001, 8 days — flagged). Effectively stalled though not marked Blocked: H-001 and H-002 (workflow failures since 13 Dec).

## Cash and stock alerts (CFO Assistant, 13 Dec — not recalculated)

- Next order to place: **Lot 3, 480 bottles, by 13 Jan 2027** (assumes Lot 2 already ordered — see Decision 2).
- Landed cost per bottle still differs between the Landed Cost tabs and Operations › Lots. Unresolved.
- December figures are unreviewed (H-001 not run). No cash-runway check yet for the Lot 2 payments or the July 2027 trough (R-02).
- No CFO output since 13 Dec; finance data is now stale (R-04).

## Top risks

| Risk | Score | Proposed action this week |
| :--- | :--- | :--- |
| R-01 Lot 3 ordered too late for July | 6 | Get lead times (T-008) by 31 Dec, then run `plan_import_lot` |
| R-02 Cash shortfall around Lot 3 payments | 6 | CFO `simulate_cash_runway` once Lot 2/3 payment dates are confirmed |
| R-03 Lot 2 arrives after January | 4 | Answer Decision 2 and request ETA before 31 Dec |
| R-04 Stale accounting data | 4 | **Triggered 20 Dec**: refresh FA Data Mon 21 Dec |
| New: tax filing / WHT remittance missed | — | Confirm Nov filings and outstanding WHT with the accountant by 23 Dec |

## Changes since Friday's wrap-up (18 Dec)

- Q-001 crossed the 7-day open-decision limit (now 8 days).
- R-04 trigger reached (FA Data 7 days old).
- T-001 now 20 days late, T-023 7 days late.
- No register edits, no new orders (last order 11 Dec), no new inputs, reviews or CFO output, no new workflow runs.

## Proposed updates (for approval; nothing has been changed)

The 14 proposals from 13 Dec and the 7 from 18 Dec still stand. Changes and additions:

**Tasks tab**
1. T-002: add to Next action "Pay by Wed 30 Dec — 31 Dec and 1 Jan are public holidays" *(assumption)*.
2. T-023: due date Mon 21 Dec 2026 (repeat of 18 Dec proposal), or Done if access is already allowed.
3. New T-024 "Refresh FA Data and month-end prep for Dec 2026 close", Compliance & finance, due Mon 21 Dec 2026 for the refresh, owner to name. (T-012 Nov close still has no due date: propose 31 Dec 2026.)
4. New T-025 "Get Lot 2 shipping confirmation and ETA", Import lots, due Wed 30 Dec 2026, owner to name (ties to R-03 trigger).

**Decisions tab**
5. Q-001: set Needed by = 31 Dec 2026.

**Risks tab**
6. R-04: Status Proposed → Triggered (note "FA Data 7 days old on 20 Dec").

Dashboard: https://docs.google.com/spreadsheets/d/1d0OIOsS-2Gl6-T3raNwpwTWA28r8SZvN4sNjEzeZ09Y/edit
