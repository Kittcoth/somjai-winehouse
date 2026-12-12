# Somjai Winehouse — AI agents

Private working repository for Somjai Winehouse Co., Ltd.'s AI agents.

- `CLAUDE.md` — orchestration and routing (Claude). `AGENTS.md` — Codex. `GEMINI.md` — Gemini.
- `global/WORKFLOW.md` — the master workflow.
- `agents/` — the CFO Assistant and Project Manager.
- `handovers/` → `reviews/` — work passed to Codex and Gemini, and their results (automated by `.github/workflows/handovers.yml`).
- `outputs/` — finished reports.

Live business data stays in the Google Sheets and FlowAccount; only extracts are copied here when a handover needs them.
