---
id: US-015
title: Send an exception event when a mock match exception is created
epic: EP-006
status: agreed
requirements: [REQ-013]
design: [SD-013]
spm_number: STRY0010035
---

## Story

As a tester, I want the mock ERP to send an exception event when I create a match exception so that the inbound integration runs as it will with the real ERP.

## Acceptance criteria

1. Given I create a match exception in the mock ERP, when it is saved, then the mock posts an event to `/api/x_imap_mockco_ptp/exception` with invoice number, PO number, supplier, exception type and variance amount.
2. Given the exceptions app accepts the event, when the response returns, then the match exception shows event status sent and the returned case number.
3. Given the exceptions app rejects the event or cannot be reached, when the response returns, then the match exception shows event status failed.
4. Given any event the mock sends, when I inspect it, then it carries only those five fields.

## Notes

REST message plus async business rule (SD-013). Authenticates as a user with `x_imap_mockco_ptp.integration`.

## Open questions

- No retry on failure unless asked.
