---
id: US-010
title: Resolve an exception from email and one portal page
epic: EP-002
status: agreed
requirements: [REQ-008]
design: [SD-008, SD-010]
spm_number: STRY0010027
---

## Story

As a buyer, I want to resolve an exception from an email link and one simple page so that I do not need a workspace.

## Acceptance criteria

1. Given a case is assigned to me, when it is assigned, then I get an email with a link to the exception page.
2. Given I open the link, when the page loads, then I see invoice number, PO number, supplier, exception type and variance amount.
3. Given I add a resolution note and choose resolve, when I submit, then the case is resolved with my note.
4. Given a case assigned to another buyer, when I open its link, then I cannot see it.

## Notes

Notification 'New exception for buyer'. Service Portal page on `/sp` with widget 'Exception resolve'. Buyer access from `x_imap_mockco_ptp.buyer` (SD-010).

## Open questions

- What a buyer must enter to resolve.
- Whether requesters use the same page.
- Service Portal or Employee Center.
