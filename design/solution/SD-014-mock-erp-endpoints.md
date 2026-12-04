---
id: SD-014
title: Mock ERP hold, release and purchase order lookup endpoints
area: integrations
fit: customise
status: agreed
requirements: [REQ-013]
stories: [US-016, US-017]
---

## Design decision

The mock ERP exposes a Scripted REST API. Hold and release set the invoice status to on hold or released and return it; these are what SD-004 calls. A third endpoint returns a purchase order's buyer, requester and PO type, so routing (SD-005) can find the owner from the PO number in the event.

## ServiceNow elements

| Element | Type | Notes |
| --- | --- | --- |
| /api/x_imap_mock_erp/invoice/{number}/hold | Scripted REST API (Fluent) | POST. Sets status on hold. |
| /api/x_imap_mock_erp/invoice/{number}/release | Scripted REST API (Fluent) | POST. Sets status released. |
| /api/x_imap_mock_erp/po/{number} | Scripted REST API (Fluent) | GET. Returns buyer, requester, po_type. Proposed, see open questions. |
| x_imap_mock_erp.integration | role | Held by the user the exceptions app calls with |

## Platform fit

Scripted REST APIs are core platform. Fit is customise because the resources are scripted.

## Upgrade impact

Low. Scripts in the mock scope.

## Open questions

- The PO lookup is a third ERP integration. DEC-002 agreed two (exception events in, hold and release out). Using the lookup needs a decision that changes DEC-002 and a change to SD-005. Until then the endpoint exists in the mock only.
- How Mockco's real ERP would give buyer, requester and PO type is still open (REQ-003).
- Error responses for unknown invoice or PO numbers: a 404 with a message, unless agreed otherwise.

## Change history

| Date | Change | Source |
| --- | --- | --- |
| 2026-12-04 | Created | /design |
| 2026-12-04 | Stories linked: US-016, US-017 | /stories |
