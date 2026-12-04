---
id: US-016
title: Hold and release invoices in the mock ERP
epic: EP-006
status: agreed
requirements: [REQ-013]
design: [SD-014]
spm_number: STRY0010036
---

## Story

As a tester, I want the mock ERP to accept hold and release calls so that payment controls can be tested end to end.

## Acceptance criteria

1. Given an open invoice, when the exceptions app calls `/api/x_imap_mock_erp/invoice/{number}/hold`, then the invoice status is on hold and the response returns it.
2. Given an invoice on hold, when the exceptions app calls `/api/x_imap_mock_erp/invoice/{number}/release`, then the invoice status is released and the response returns it.
3. Given an unknown invoice number, when either endpoint is called, then the response is not found with a message and no invoice changes.
4. Given a caller without `x_imap_mock_erp.integration`, when it calls either endpoint, then the call is refused.

## Notes

Scripted REST API in the mock scope (SD-014). Called by SD-004.

## Open questions

- Whether a paid invoice can be held. Not stated; the mock refuses it unless agreed otherwise.
