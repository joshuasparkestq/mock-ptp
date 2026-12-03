# Repo to SPM field mapping

Mapping for publishing epics and stories to SPM on IMA2. Field names read on IMA2 on 2026-12-03 (instance: IMA2 sys_dictionary nameINrm_story,rm_epic).

## Stories: table rm_story

| Repo | SPM field | Notes |
| --- | --- | --- |
| title | short_description | |
| Story sentence and Notes | description | |
| Acceptance criteria | acceptance_criteria | HTML field on IMA2. Written as a numbered list. |
| epic | epic | Reference to rm_epic, found by the epic's correlation_id |
| id | correlation_id | With correlation_display = `mockco-ptp repo`. Re-runs match on both and update, not duplicate. |
| spm_number | number | Returned by SPM, written back to the repo |

## Epics: table rm_epic

| Repo | SPM field | Notes |
| --- | --- | --- |
| title | short_description | |
| Outcome | description | |
| id | correlation_id | As for stories |

## Product

Not set. On IMA2 `rm_story.product` and `rm_epic.product` reference `cmdb_model`, while `rm_product` extends `planned_task`, so a product created in `rm_product` cannot be linked through that field. How stories group under a product is to verify on instance. A product created on 2026-12-03 was removed and the field cleared on all records (instance: IMA2 sys_script_execution_history 77c106ff3bfc13909eb373c5e4e45a7d).

## Owned by SPM, never written from the repo

State, sprint, assigned to, story points.
