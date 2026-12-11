---
id: REQ-013
title: Mock ERP for building and testing the ERP integrations
status: changed
priority: must
source: inputs/manual/2026-12-04-mock-erp.md
decisions: [DEC-004]
design: [SD-012, SD-013, SD-014]
---

## Statement

A mock ERP stands in for Mockco's ERP during build and test. It holds suppliers, purchase orders (with buyer, requester and PO type goods or services), invoices (with a status that includes on hold, released and paid) and match exceptions (with exception type and variance amount). When a match exception is created, the mock posts the event to the exceptions app. It offers hold and release endpoints that the exceptions app calls. TEST ONLY: it also sends a daily summary of open exceptions.

## Rationale

The ERP stories can be built and tested end to end before Mockco confirms its interface (DEC-004). Every field and behaviour in the mock is an assumption, not a fact about Mockco's ERP.

## Open questions

- Fields of each mock table beyond those listed are not stated. Design keeps them to what the exceptions app needs.
- Test data volumes and values are not stated.
- TEST ONLY: who receives the daily summary is not stated.
- Whether Mockco should see or review the mock is not stated.

## Change history

| Date | Change | Source |
| --- | --- | --- |
| 2026-12-04 | Created | inputs/manual/2026-12-04-mock-erp.md |
| 2026-12-04 | Design linked: SD-012, SD-013, SD-014 | /design |
| 2026-12-11 | TEST ONLY. Changed. Old: no summary. New: daily summary of open exceptions. | inputs/meetings/2026-12-10-ptp-follow-up-2.md#00:01:30 |
