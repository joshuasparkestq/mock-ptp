---
id: SD-008
title: Buyers resolve from a notification and one portal page
area: experience
fit: customise
status: agreed
requirements: [REQ-008, REQ-012]
stories: [US-009, US-010]
---

## Design decision

Buyers get an email notification with a link to one Service Portal page. The page shows the exception and lets the buyer add a resolution note and mark it resolved. Buyers do not use a workspace.

## ServiceNow elements

| Element | Type | Notes |
| --- | --- | --- |
| New exception for buyer | notification | Link to the portal page |
| x_imap_mockco_ptp_exception page | Service Portal page | On the existing /sp portal |
| Exception resolve | Service Portal widget | Shows case data, resolution note, resolve action |

## Platform fit

The Service Portal (`/sp`) and Employee Center (`/esc`) exist on IMA2 (instance: IMA2 sp_portal url_suffix=sp^ORurl_suffix=esc, read 2026-12-03). Fit is customise because the resolve widget is new.

## Upgrade impact

Low. The widget is in the app scope. Re-test the page after portal or theme upgrades.

## Open questions

- What a buyer must enter to resolve.
- Whether requesters use the same page.
- Service Portal or Employee Center as the home for the page.

## Change history

| Date | Change | Source |
| --- | --- | --- |
| 2026-12-03 | Created | /design |
| 2026-12-03 | Stories linked: US-009, US-010 | /stories |
