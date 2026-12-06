---
id: REQ-002
title: Support seven invoice exception types
status: changed
priority: tbc
source: inputs/meetings/2026-12-01-ptp-invoice-exceptions-workshop.md#00:07:20
decisions: []
design: [SD-002, SD-003]
---

## Statement

The solution handles seven exception types: price mismatch, quantity mismatch, missing goods receipt, missing purchase order, suspected duplicate, tax code mismatch and blocked supplier.

## Rationale

These are the exception types the procurement manager sees today. Tax code mismatch was added by the AP lead as a missed type (follow-up 1, 00:06:20). Blocked supplier was added by the AP lead: the ERP stops the match when the supplier is blocked for payment (follow-up 2, 00:01:30). It arrives through the same event with the same five fields (platform owner, follow-up 2, 00:02:40).

## Open questions

- Answered: the ERP event carries the exception type (follow-up 1, 00:04:05). The code values for each type are not stated.
- Whether other types can occur and how to handle them is not stated.
- The ERP code value for blocked supplier is not stated.
- Priority not stated in the workshop. Confirm must or should.

## Change history

| Date | Change | Source |
| --- | --- | --- |
| 2026-12-03 | Created | inputs/meetings/2026-12-01-ptp-invoice-exceptions-workshop.md#00:07:20 |
| 2026-12-08 | Exception types changed: old five types, new six types (tax code mismatch added) | inputs/meetings/2026-12-08-ptp-follow-up.md#00:06:20 |
| 2026-12-08 | Open question on type in the event answered | inputs/meetings/2026-12-08-ptp-follow-up.md#00:04:05 |
| 2026-12-03 | Design linked: SD-002, SD-003 | /design |
| 2026-12-10 | Exception types changed: old six types, new seven types (blocked supplier added) | inputs/meetings/2026-12-10-ptp-follow-up-2.md#00:01:30 |
