---
id: US-003
title: Create a case from each ERP exception event
epic: EP-001
status: changed
requirements: [REQ-001, REQ-002]
design: [SD-003]
spm_number: STRY0010020
---

## Story

As an AP agent, I want every ERP matching exception to create a case automatically so that nobody retypes exceptions.

## Acceptance criteria

1. Given a valid ERP event with invoice number, PO number, supplier, exception type and variance amount, when the ERP posts it to the exception API, then one case is created with those values.
2. Given a valid event, when the case is created, then the API returns the case number to the ERP.
3. Given events for each of the seven exception types, when each is posted, then each case shows the matching exception type.
4. Given the integration user, when it tries to log in to the user interface, then access is refused.

## Notes

Scripted REST API `/api/x_imap_mockco_ptp/exception`, POST. Integration user holds `x_imap_mockco_ptp.integration` only (SD-010). No polling (DEC-001).

## Open questions

- Transport, authentication and message format.
- ERP code values for each exception type, including blocked supplier.
- Behaviour on a repeat event for the same invoice and type.
- Response the ERP expects on failure.

## Change history

| Date | Change | Source |
| --- | --- | --- |
| 2026-12-10 | AC3 changed: old six types, new seven (blocked supplier added), per SD-003 | inputs/meetings/2026-12-10-ptp-follow-up-2.md#00:01:30 |
