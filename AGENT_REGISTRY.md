# Agent Registry — Somjai Winehouse

| Agent | Folder | Handles | Playbooks | Hands off to |
| :--- | :--- | :--- | :--- | :--- |
| **CFO Assistant** | `agents/CFO_Assistant/` | Cash, profitability, pricing, landed cost, VAT, stock and reorder timing, forecast vs actuals | `reconcile_monthly_actuals`, `simulate_cash_runway`, `optimize_channel_pricing`, `calculate_new_lot_landed_cost`, `evaluate_opex_affordability` | Project Manager for schedules and task follow-up |
| **Project Manager** | `agents/Project_Manager/` | Tasks, milestones, deadlines, owners, risks, meetings, project plans, weekly status | `weekly_status_update`, `plan_import_lot`, `plan_new_project`, `review_risks`, `capture_meeting` | CFO Assistant for every financial figure |

## Adding a new agent

1. Create `agents/<Agent_Name>/` with `agents.md`, `memory.md`, and `skills.md`, following the existing agents' format.
2. Add a row to the table above.
3. Add a routing row to section 1 of `AGENTS.md`.
4. Add its context location to `MEMORY.md`.
