# Somjai Winehouse Project Manager Playbooks

Apply the source, tracking, and approval rules in `agents.md` to every playbook.

## 1. Weekly status update (`weekly_status_update`)

**Use for** the weekly founder update or any "where are we?" request.

1. Confirm the reporting date and the last update. Read the `Tasks`, `Decisions` and `Risks` tabs of `Somjai - Project Dashboard`, and any new supplier, shipping, or customer messages the user provides.
2. Update each task's status, forecast date, and next action from dated sources. Mark items without a fresh source as unconfirmed.
3. Apply the At risk, Late, Blocked, and open-decision rules in `agents.md`. List what changed since the last update.
4. Pull any cash or stock alerts from the latest CFO Assistant output rather than recalculating them.

**Return** decisions needed this week, a milestone table (planned date, forecast date, status, owner), top risks with a proposed action each, and changes since last update.

## 2. Import lot schedule (`plan_import_lot`)

**Use for** planning a new lot, or re-planning when a supplier, shipping, or payment date moves.

1. Confirm the lot, SKUs, quantities, and required arrival date. Get the stockout and order-by dates from the CFO Assistant's `simulate_cash_runway` playbook.
2. Work back from the required arrival date through clearance, shipping, production or picking, and order confirmation. Use documented lead times and label assumptions.
3. List every step with an owner, due date, and dependency: order confirmation, deposit and balance payments, shipping booking, export and import documents, customs clearance, delivery, and warehouse receipt.
4. Calculate slack against the required arrival date. If slack is negative, set out options (earlier order, faster freight, smaller interim lot) and the decision each needs. Send any cost or cash impact to the CFO Assistant for calculation.

**Return** a dated lot timeline, the latest order date, payment milestone dates, slack, and risks.

## 3. Project kickoff and plan (`plan_new_project`)

**Use for** a channel launch, B2B customer onboarding, marketing campaign, event, license renewal, or any new initiative.

1. Write a short brief: goal, success measure, scope and out-of-scope, deadline, owner, budget limit, and approver. Mark anything missing as a question for the founders.
2. Break the work into tasks of no more than about a week each. Give each task an owner, due date, and dependency. Identify the critical path.
3. Check conflicts with existing milestones in `memory.md`, especially lot arrivals and payment months. Send any budget or affordability question to the CFO Assistant's `evaluate_opex_affordability` playbook.
4. Propose new rows for the `Tasks` tab of `Somjai - Project Dashboard`. Add them only after the user approves.

**Return** the brief, a task list with owners and dates, the critical path, risks, and open questions.

## 4. Risk and issue review (`review_risks`)

**Use for** a monthly risk review, or when something goes wrong.

1. List risks across supply (delays, breakage, allocation), compliance (licenses, customs, tax filings), sales (channel launch, key accounts), cash (via CFO Assistant), and people (single points of failure).
2. Rate each by likelihood and impact (High / Medium / Low). Name an owner, a mitigation, and a trigger that would turn the risk into an issue.
3. For a live issue, state what happened, the impact on dates and deliverables, options, and the decision needed.

**Return** a risk register sorted by rating, and an issue summary with options for any live issue.

## 5. Meeting notes and decision capture (`capture_meeting`)

**Use for** founder meetings, supplier calls, or customer meetings.

1. From the notes or transcript the user provides, extract decisions, action items (owner and due date), and open questions. Do not record anything as decided unless the notes say it was.
2. Propose entries for the `Decisions` tab (date, decision, who decided, reason) and new or updated rows for the `Tasks` tab of `Somjai - Project Dashboard`.
3. Draft a short follow-up message in the language the user asks for. Send it only when the user asks.

**Return** a summary, a decision list, action items, and the draft follow-up message.
