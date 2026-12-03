---
name: render
description: Generate the solution design document, requirements list or traceability matrix in docs/ from records on main.
argument-hint: [sdd | requirements | traceability | all]
---

Render: $ARGUMENTS (default `all`). Build only from main.

1. **Branch** `render/<yyyy-mm-dd>` from main.
2. **Generate** what was asked. Every document opens with: title, "Generated from main at commit <short hash> on <date>. Do not edit by hand."
   - `sdd`: docs/solution-design.md. Sections by design area. Each record shows its decision, platform fit, ServiceNow elements, upgrade impact, linked requirements and open questions.
   - `requirements`: docs/requirements.md. A table of ID | Title | Priority | Status | Source, then each requirement in full with its change history.
   - `traceability`: run `python3 tools/trace.py`. It writes docs/traceability.md.
3. **Word copies.** If pandoc is installed, also write `.docx` versions next to each Markdown file.
4. **Commit** `render: <documents>` and ask the user to review and merge.
