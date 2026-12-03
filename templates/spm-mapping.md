# Repo to SPM field mapping (dry run)

Draft mapping for publishing epics and stories through the Table API. Confirm every field name on the client instance before a live run.

## Stories: table rm_story

| Repo | SPM field | Notes |
| --- | --- | --- |
| title | short_description | |
| Story sentence and Notes | description | |
| Acceptance criteria | acceptance_criteria | Confirm the field exists on the instance |
| epic | epic | Reference to rm_epic; needs the epic's sys_id |
| id | To agree | Field that holds the repo ID, so re-runs update rather than duplicate. Agree with the platform owner |
| spm_number | number | Returned by SPM, written back to the repo |

## Epics: table rm_epic

| Repo | SPM field | Notes |
| --- | --- | --- |
| title | short_description | |
| Outcome | description | |
| id | To agree | As for stories |

## Owned by SPM, never written from the repo

State, sprint, assigned to, story points.
