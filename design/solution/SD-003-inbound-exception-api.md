---
id: SD-003
title: Inbound REST API creates exception cases
area: integrations
fit: customise
status: changed
requirements: [REQ-001, REQ-002]
stories: [US-003]
---

## Design decision

The app exposes a Scripted REST API. The ERP posts one event per failed match with invoice number, PO number, supplier, exception type and variance amount. The API validates the payload and creates a `x_imap_mockco_ptp_exception` record. No polling.

## ServiceNow elements

| Element | Type | Notes |
| --- | --- | --- |
| /api/x_imap_mockco_ptp/exception | Scripted REST API (Fluent) | POST. Returns the case number. |
| Integration user | user, role | Inbound role only, no UI access |
| Payload mapping | script include | Maps ERP type codes to the exception_type choice |
| ATF inbound test | test | Posts sample events for all seven types and checks the case |

## Platform fit

Scripted REST APIs are core platform, so no plugin is needed. This follows DEC-001 (event-driven, no polling).

## Upgrade impact

Low. Everything sits in the scoped app. Re-run the app's ATF suite after each family upgrade.

## Open questions

- Transport, authentication and message format (JSON or other) are not stated.
- Behaviour on a repeat event for the same invoice and type.
- Response the ERP expects on success and failure.
- The ERP code for blocked supplier (REQ-002). The mapping uses the choice value until it is known.

## Change history

| Date | Change | Source |
| --- | --- | --- |
| 2026-12-03 | Created | /design |
| 2026-12-03 | Stories linked: US-003 | /stories |
| 2026-12-10 | Types accepted changed: old six, new seven (blocked supplier added). Same five-field event (follow-up 2, 00:02:40). | inputs/meetings/2026-12-10-ptp-follow-up-2.md#00:01:30 |
