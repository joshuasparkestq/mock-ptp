---
id: REQ-003
title: Route each exception to the right owner by type
status: agreed
priority: tbc
source: inputs/meetings/2026-12-01-ptp-invoice-exceptions-workshop.md#00:09:02
decisions: []
design: []
---

## Statement

Price and quantity mismatches go to the buyer on the purchase order. Missing goods receipt goes to the requester. Missing purchase order goes to procurement. Suspected duplicates go to AP.

## Rationale

Stated by the AP lead as the current ownership of each exception type.

## Open questions

- How the buyer and requester are identified (from the event or from purchase order data) is not stated.
- Which group or person represents procurement and AP is not stated.
- What happens if no buyer or requester can be found is not stated.
- Priority not stated in the workshop. Confirm must or should.

## Change history

| Date | Change | Source |
| --- | --- | --- |
| 2026-12-03 | Created | inputs/meetings/2026-12-01-ptp-invoice-exceptions-workshop.md#00:09:02 |
