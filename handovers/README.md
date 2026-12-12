# Handovers

Assignments from Claude to Codex or Gemini (`global/WORKFLOW.md` §9).

1. Claude copies `TEMPLATE.md` to `YYYY-MM-DD_<TaskID>_<topic>.md` and fills it in. The line `- **Assigned platform:** Codex` (or `Gemini`) decides who runs it.
2. Data the platform needs goes in `data/<TaskID>/` (CSV or Markdown, with source range and as-of time).
3. Committing the handover to `main` starts `.github/workflows/handovers.yml`, which runs the assigned platform and commits its result to `reviews/YYYY-MM-DD_<platform>_<TaskID>.md`.
4. Claude reads the review, resolves the findings, and reports to the user.

To rerun a handover by hand: GitHub → Actions → "Handovers to Codex and Gemini" → Run workflow, and enter the handover's path.
