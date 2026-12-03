---
id: REQ-002
title: Support six invoice exception types
status: changed
priority: tbc
source: inputs/meetings/2026-12-01-ptp-invoice-exceptions-workshop.md#00:07:20
decisions: []
design: [SD-002, SD-003]
---

## Statement

The solution handles six exception types: price mismatch, quantity mismatch, missing goods receipt, missing purchase order, suspected duplicate and tax code mismatch.

## Rationale

These are the exception types the procurement manager sees today. Tax code mismatch was added by the AP lead as a missed type (follow-up 1, 00:06:20).

## Open questions

- Answered: the ERP event carries the exception type (follow-up 1, 00:04:05). The code values for each type are not stated.
- Whether other types can occur and how to handle them is not stated.
- Priority not stated in the workshop. Confirm must or should.

## Change history

| Date | Change | Source |
| --- | --- | --- |
| 2026-12-03 | Created | inputs/meetings/2026-12-01-ptp-invoice-exceptions-workshop.md#00:07:20 |
| 2026-12-08 | Exception types changed: old five types, new six types (tax code mismatch added) | inputs/meetings/2026-12-08-ptp-follow-up.md#00:06:20 |
| 2026-12-08 | Open question on type in the event answered | inputs/meetings/2026-12-08-ptp-follow-up.md#00:04:05 |
| 2026-12-03 | Design linked: SD-002, SD-003 | /design |
