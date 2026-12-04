---
name: build
description: Write Fluent code and ATF tests for stories on main, in the scoped app their design records name. Builds locally; installing to IMA2 is a separate, approved step.
argument-hint: <US IDs>
---

Build these stories: $ARGUMENTS. Stories must be on main (rule 9). Refuse any that are not.

1. **Read** each story, its design records and requirements on main. Read the Instance section of CLAUDE.md.
2. **Pick the app** from the design record: `build/mockco-ptp` for scope `x_imap_mockco_ptp`, `build/mock-erp` for scope `x_imap_mock_erp`. One branch may touch both apps only if the stories need it.
3. **Read the SDK guidance** before writing code: use the `servicenow-sdk:now-sdk` skill and `now-sdk explain <topic>` for each metadata type you write.
4. **Branch.** `build/<yyyy-mm-dd>-<slug>` from main.
5. **Write Fluent code** in `src/fluent/`, one file per story or design element, named after it (for example `exception-table.now.ts`). Start each file with a comment naming the US and SD IDs it implements. Use only the tables, fields, values and names in the design record. Nothing outside the app scope; no global changes.
6. **Write ATF tests** for each acceptance criterion that can be tested on the platform, in `src/fluent/tests/`, named after the story (for example `US-002.now.ts`). Name each test step after its criterion number.
7. **Build locally:** `npx now-sdk build` in the app folder. Fix every error. Do not install.
8. **Commit** `build: <US IDs>` and open a pull request. List any acceptance criterion that has no ATF test and why.
9. **Install only after merge.** When the user asks to install, check you are on main and up to date, show what will install (app, version, commit), and wait for approval. Then run the SDK install command in the app folder with the `dev` credential alias (IMA2), run the app's ATF suite, and verify with `now-sdk query` that the new tables, fields and records exist. Report the result with links. Record the install in `build/install-log.md` on a branch and open a pull request.

Never use `now-sdk exec` to build or change app metadata.
