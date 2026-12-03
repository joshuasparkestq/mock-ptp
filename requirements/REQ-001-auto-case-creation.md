---
id: REQ-001
title: Create a case automatically for every invoice exception
status: agreed
priority: tbc
source: inputs/meetings/2026-12-01-ptp-invoice-exceptions-workshop.md#00:03:12
decisions: [DEC-001]
design: [SD-002, SD-003]
---

## Statement

Every invoice exception flagged by the ERP becomes a case in ServiceNow automatically, with no retyping.

## Rationale

Today exceptions sit in a shared mailbox and a spreadsheet, copied by hand and chased by email (00:00:40, 00:02:05).

## Open questions

- Answered: each ERP event carries invoice number, purchase order number, supplier, exception type and variance amount (follow-up 1, 00:04:05). Transport and message format are not stated.
- Which data from the event must appear on the case is not stated.
- Priority not stated in the workshop. Confirm must or should.

## Change history

| Date | Change | Source |
| --- | --- | --- |
| 2026-12-03 | Created | inputs/meetings/2026-12-01-ptp-invoice-exceptions-workshop.md#00:03:12 |
| 2026-12-08 | Open question on event content answered | inputs/meetings/2026-12-08-ptp-follow-up.md#00:04:05 |
| 2026-12-03 | Design linked: SD-002, SD-003 | /design |
