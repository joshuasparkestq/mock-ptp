---
id: REQ-003
title: Route each exception to the right owner by type
status: changed
priority: tbc
source: inputs/meetings/2026-12-01-ptp-invoice-exceptions-workshop.md#00:09:02
decisions: []
design: [SD-002, SD-005]
---

## Statement

Price and quantity mismatches go to the buyer on the purchase order. Missing goods receipt goes to the requester, except on a services purchase order, where it goes to the buyer. Missing purchase order goes to procurement. Suspected duplicates go to AP. Tax code mismatches go to the tax team.

## Rationale

Stated by the AP lead as the current ownership of each exception type. Services invoices have no goods receipt, so the buyer owns a missing receipt on a services purchase order (procurement manager, follow-up 1, 00:08:45). Tax code mismatches go to the tax team (AP lead, follow-up 1, 00:06:20).

## Open questions

- How the buyer and requester are identified (from the event or from purchase order data) is not stated.
- Which group or person represents procurement and AP is not stated.
- What happens if no buyer or requester can be found is not stated.
- How a services purchase order is identified is not stated. The ERP event does not carry purchase order type (follow-up 1, 00:04:05).
- Which group represents the tax team is not stated.
- Who works blocked supplier cases is not stated. The AP lead will check with the supplier master data team (follow-up 2, 00:03:50, ACT-004).
- Priority not stated in the workshop. Confirm must or should.

## Change history

| Date | Change | Source |
| --- | --- | --- |
| 2026-12-03 | Created | inputs/meetings/2026-12-01-ptp-invoice-exceptions-workshop.md#00:09:02 |
| 2026-12-08 | Routing changed: added tax code mismatch to tax team | inputs/meetings/2026-12-08-ptp-follow-up.md#00:06:20 |
| 2026-12-08 | Routing changed: old missing goods receipt to requester, new to buyer on a services purchase order | inputs/meetings/2026-12-08-ptp-follow-up.md#00:08:45 |
| 2026-12-03 | Design linked: SD-002, SD-005 | /design |
| 2026-12-10 | Open question added: routing for blocked supplier (new type in REQ-002) | inputs/meetings/2026-12-10-ptp-follow-up-2.md#00:03:50 |
