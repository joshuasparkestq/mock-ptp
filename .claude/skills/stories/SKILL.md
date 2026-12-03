---
name: stories
description: Write user stories with Given/When/Then acceptance criteria for solution design records on main that have no stories yet.
argument-hint: [optional SD IDs]
---

Write stories for: $ARGUMENTS (if empty, every design record on main with no stories).

1. **Read** the design records, the requirements they cover and any existing epics and stories on main.
2. **Epics.** Group stories under an epic per business capability. Reuse an existing EP record where one fits; otherwise create one from templates/epic.md.
3. **Stories.** One file per story from templates/story.md, with the next free US ID:
   - A user story sentence for a named persona.
   - Three to six acceptance criteria in Given/When/Then form, testable and in plain business language.
   - Only fields, values and behaviour the design record names. Gaps go in Open questions.
4. **Link both ways.** Add US IDs to each design record's `stories` list; each story lists its `design` and `requirements`.
5. **Branch and commit.** `stories/<yyyy-mm-dd>-<slug>`, commit `stories: <US IDs>`.
6. **Report:** a table of US ID | Epic | Title | Design | Requirements, then ask the user to review and merge. Merging approves the stories for SPM.
