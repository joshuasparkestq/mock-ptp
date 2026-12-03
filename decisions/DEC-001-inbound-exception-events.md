---
id: DEC-001
title: ERP exception events create cases through an inbound integration
status: agreed
date: 2026-12-01
owner: AP lead (Mockco)
source: inputs/meetings/2026-12-01-ptp-invoice-exceptions-workshop.md#00:05:48
affects: [REQ-001]
---

## Decision

An inbound integration from the ERP creates a case for each invoice exception. The ERP sends an event when matching fails; ServiceNow does not poll the ERP. Agreed by the AP lead at 00:05:55.

## Context

Exceptions are copied by hand from the ERP into a spreadsheet and chased by email (00:02:05). The AP lead wants every exception to become a case with no retyping (00:03:12). The platform owner said the ERP can send an event and would rather not poll (00:04:30).

## Change history

| Date | Change | Source |
| --- | --- | --- |
| 2026-12-03 | Created | inputs/meetings/2026-12-01-ptp-invoice-exceptions-workshop.md#00:05:48 |
