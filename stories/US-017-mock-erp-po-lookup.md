---
id: US-017
title: Look up a purchase order's buyer, requester and type
epic: EP-006
status: agreed
requirements: [REQ-013]
design: [SD-014]
spm_number: STRY0010037
---

## Story

As a developer, I want to look up a purchase order in the mock ERP so that routing can find the buyer, requester and PO type when the case is created.

## Acceptance criteria

1. Given a purchase order in the mock ERP, when `/api/x_imap_mock_erp/po/{number}` is called, then the response returns its buyer, requester and PO type.
2. Given an unknown PO number, when the endpoint is called, then the response is not found with a message.
3. Given a caller without `x_imap_mock_erp.integration`, when it calls the endpoint, then the call is refused.

## Notes

Exists in the mock only. Routing (SD-005) does not use it until a decision changes DEC-002 (SD-014 open questions).

## Open questions

- Decision to use the lookup for routing, which would change DEC-002 and SD-005.
- How Mockco's real ERP gives buyer, requester and PO type (REQ-003).
