---
name: publish-stories
description: Publish approved epics and stories from main to SPM on IMA2, then write the SPM numbers back to the repo on a branch.
disable-model-invocation: true
---

Publish epics and stories on main to SPM on IMA2. This writes to the instance, so it needs the user's approval for each run (CLAUDE.md, Instance).

1. **Check you are on main**, up to date with origin, and the working tree is clean. Stories on main are approved, because merging is approval.
2. **Select** every epic and story on main that is not withdrawn. Records with an `spm_number` are updated; records without one are created.
3. **Map** each one using templates/spm-mapping.md.
4. **Show the plan** (counts to create and update, the commit on main) and ask the user to approve the run.
5. **Write** with one `now-sdk exec --auth dev --scope global` script, with `--reason` naming the commit, and the default rollback context. Upsert on `correlation_id` plus `correlation_display = mockco-ptp repo`. Set `product` to the Application Model named in templates/spm-mapping.md, found by name in `cmdb_application_product_model`; never use `rm_product`. Never write state, sprint, assigned to or story points.
6. **Verify** with `now-sdk query` that each record exists and links to its epic.
7. **Write back** the SPM numbers to `spm_number` on a branch `publish-stories/<yyyy-mm-dd>-<slug>`, commit `publish-stories: <IDs>`, open a pull request.
8. **Report:** a table of ID | Table | Action | SPM number, the execution history and rollback links, then anything to fix.
