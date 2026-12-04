---
id: SD-013
title: Mock ERP posts exception events to the exceptions app
area: integrations
fit: customise
status: agreed
requirements: [REQ-013]
stories: [US-015]
---

## Design decision

When a match exception is created in the mock ERP, an async business rule posts the event to the exceptions app's inbound API (SD-003). The payload carries exactly the five fields Mockco confirmed: invoice number, PO number, supplier, exception type and variance amount. The mock stores the returned case number and sets event_status.

## ServiceNow elements

| Element | Type | Notes |
| --- | --- | --- |
| Exception event | REST message (Fluent) | POST to `/api/x_imap_mockco_ptp/exception` on IMA2 |
| Send exception event | async business rule | On insert of `x_imap_mock_erp_match_exception`; sets event_status sent or failed |
| Credential | basic auth profile | Integration user holding `x_imap_mockco_ptp.integration` (SD-010) |

## Platform fit

Outbound REST is active (instance: IMA2 v_plugin id=com.glide.rest, read 2026-12-04). A REST message plus an async business rule needs no IntegrationHub entitlement. The IntegrationHub REST step is still unconfirmed on IMA2 (SD-004). Fit is customise because of the business rule script.

## Upgrade impact

Low. One script in the mock scope.

## Open questions

- Retry on failure: none in the mock unless asked.
- The event stays at five fields, as Mockco confirmed (follow-up 1, 00:04:05). Buyer, requester and PO type are not added to it.

## Change history

| Date | Change | Source |
| --- | --- | --- |
| 2026-12-04 | Created | /design |
| 2026-12-04 | Stories linked: US-015 | /stories |
