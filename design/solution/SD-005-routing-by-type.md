---
id: SD-005
title: Route exceptions with a decision table
area: process
fit: configure
status: agreed
requirements: [REQ-003]
stories: [US-006]
---

## Design decision

A flow assigns each new case with a decision table keyed on exception type and the services PO flag. Price and quantity mismatches and missing receipts on services POs go to the buyer. Other missing receipts go to the requester. Missing PO goes to procurement, suspected duplicates to AP and tax code mismatches to the tax team.

## ServiceNow elements

| Element | Type | Notes |
| --- | --- | --- |
| Exception routing | decision table | Inputs: exception_type, services_po. Output: assignee type or group. |
| Route new exception | flow | Runs on create and sets assignment |
| AP, Procurement, Tax team | groups | Created as app records; members to confirm |

## Platform fit

A decision table keeps routing as data, so a change like the 8 December services rule needs no code.

## Upgrade impact

None for configure.

## Open questions

- How buyer and requester are found: the event carries a PO number only.
- Group names and members for AP, procurement and the tax team.
- Fallback when no buyer or requester is found.
- Who works blocked supplier cases (REQ-003, ACT-004). Until it is known, the decision table has no row for blocked supplier and those cases stay unassigned.

## Change history

| Date | Change | Source |
| --- | --- | --- |
| 2026-12-03 | Created | /design |
| 2026-12-03 | Stories linked: US-006 | /stories |
| 2026-12-10 | Open question added: routing for blocked supplier | inputs/meetings/2026-12-10-ptp-follow-up-2.md#00:03:50 |
