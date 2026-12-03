---
id: REQ-007
title: ServiceNow places and releases holds in the ERP
status: agreed
priority: tbc
source: inputs/meetings/2026-12-01-ptp-invoice-exceptions-workshop.md#00:15:30
decisions: [DEC-002]
design: [SD-004]
---

## Statement

ServiceNow calls the ERP to put an invoice on hold and to release it.

## Rationale

Holding an invoice means ServiceNow calls back into the ERP (00:15:30). Agreed as the second integration (00:16:10).

## Open questions

- Which events trigger a release is not stated.
- Whether holds apply to exception types other than suspected duplicates is not stated.
- ERP interface for hold and release is not stated.
- Priority not stated in the workshop. Confirm must or should.

## Change history

| Date | Change | Source |
| --- | --- | --- |
| 2026-12-03 | Created | inputs/meetings/2026-12-01-ptp-invoice-exceptions-workshop.md#00:15:30 |
| 2026-12-03 | Design linked: SD-004 | /design |
