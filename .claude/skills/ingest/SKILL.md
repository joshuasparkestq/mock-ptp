---
name: ingest
description: Turn a meeting transcript, email or manual note into draft decision, requirement and action records on a branch. Use for design workshops, follow-up meetings and any typed input.
argument-hint: [path to input file, or pasted text]
---

Ingest this input: $ARGUMENTS

1. **Get the input.** If a path was given, read it. If text was pasted, save it first as `inputs/manual/<yyyy-mm-dd>-<slug>.md` with front matter `source: manual`, `author`, `date`.
2. **Read what is already true.** Read every record on main in decisions/, actions/ and requirements/.
3. **Extract.** List each decision, requirement, action, open question and out-of-scope item the input states. Note the timestamp (or line) that supports each one. Do not infer detail the input does not state.
4. **Match.** For each point, decide: new record, change to an existing record, confirms an existing record (no edit), or withdraws one.
5. **Branch.** `git switch -c ingest/<yyyy-mm-dd>-<slug>` from main.
6. **Write.** Create new records from templates/ with the next free ID. For changes, follow CLAUDE.md rule 7: edit in place, `status: changed`, add a Change history line. Link requirements to the decisions behind them.
7. **Commit.** One commit: `ingest: <input path>` followed by the IDs touched.
8. **Report** in this shape, then stop:
   - A table: ID | New, Changed or Withdrawn | One-line summary | Source
   - Open questions raised by the input
   - "Review with `git diff main...ingest/<branch>` and merge when you are happy."
