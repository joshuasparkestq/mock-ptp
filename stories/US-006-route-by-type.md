---
id: US-006
title: Route each exception to its owner
epic: EP-002
status: changed
requirements: [REQ-003]
design: [SD-005]
spm_number: STRY0010023
---

## Story

As the AP lead, I want each new exception assigned by type so that the right person picks it up without AP triage.

## Acceptance criteria

1. Given a new price mismatch or quantity mismatch, when it is created, then it is assigned to the buyer on the purchase order.
2. Given a new missing goods receipt that is not on a services PO, when it is created, then it is assigned to the requester.
3. Given a new missing goods receipt on a services PO, when it is created, then it is assigned to the buyer.
4. Given a new missing purchase order, suspected duplicate or tax code mismatch, when it is created, then it is assigned to the Procurement, AP or Tax team group respectively.
5. Given an admin changes a row in the routing decision table, when the next case is created, then the new routing applies without a code change.
6. Given a new blocked supplier exception, when it is created, then it stays unassigned until its owner is agreed (ACT-004).

## Notes

Decision table 'Exception routing' with inputs exception_type and services_po. Flow 'Route new exception' on create. Groups AP, Procurement and Tax team as app records.

## Open questions

- How the buyer and requester are found from the PO number.
- Fallback when no buyer or requester is found.
- Group members.
- Who works blocked supplier cases (REQ-003, ACT-004).

## Change history

| Date | Change | Source |
| --- | --- | --- |
| 2026-12-10 | AC6 added: blocked supplier stays unassigned until its owner is agreed (SD-005) | inputs/meetings/2026-12-10-ptp-follow-up-2.md#00:03:50 |
