# Repo to SPM field mapping

Mapping for publishing epics and stories to SPM on IMA2. Field names read on IMA2 on 2026-12-03 (instance: IMA2 sys_dictionary nameINrm_story,rm_epic).

## Stories: table rm_story

| Repo | SPM field | Notes |
| --- | --- | --- |
| title | short_description | |
| Story sentence and Notes | description | |
| Acceptance criteria | acceptance_criteria | HTML field on IMA2. Written as a numbered list. |
| epic | epic | Reference to rm_epic, found by the epic's correlation_id |
| (fixed) | product | Application Model "Mockco PTP invoice exceptions", see Product |
| id | correlation_id | With correlation_display = `mockco-ptp repo`. Re-runs match on both and update, not duplicate. |
| spm_number | number | Returned by SPM, written back to the repo |

## Epics: table rm_epic

| Repo | SPM field | Notes |
| --- | --- | --- |
| title | short_description | |
| Outcome | description | |
| (fixed) | product | As for stories |
| id | correlation_id | As for stories |

## Product

Every epic and story sets `product` to the Application Model "Mockco PTP invoice exceptions" (`cmdb_application_product_model`, sys_id 18954e4c3b055790a8f55cd643e45a09). On IMA2 `product` on rm_story and rm_epic references `cmdb_model`, not `rm_product`, so a planning product in `rm_product` cannot be used (instance: IMA2 sys_dictionary nameINrm_story,rm_epic^element=product, read 2026-12-03). The existing story with a working product uses an Application Model too.

History: a product created in `rm_product` on 2026-12-03 was removed (execution 77c106ff3bfc13909eb373c5e4e45a7d). The Application Model was created and set on all 18 records on 2026-12-04 (execution 1c954e4c3b055790a8f55cd643e45a07).

## Owned by SPM, never written from the repo

State, sprint, assigned to, story points.
