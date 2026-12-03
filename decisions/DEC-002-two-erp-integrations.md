---
id: DEC-002
title: Two ERP integrations: inbound exception events, outbound hold and release
status: agreed
date: 2026-12-01
owner: Finance controller (Mockco)
source: inputs/meetings/2026-12-01-ptp-invoice-exceptions-workshop.md#00:16:10
affects: [REQ-006, REQ-007]
---

## Decision

The solution has two integrations with the ERP: inbound exception events, and outbound hold and release. Agreed by the finance controller at 00:16:18.

## Context

A suspected duplicate must be put on hold in the ERP straight away (00:14:05). The platform owner noted that holding the invoice means ServiceNow calls back into the ERP, which is a second integration (00:15:30).

## Change history

| Date | Change | Source |
| --- | --- | --- |
| 2026-12-03 | Created | inputs/meetings/2026-12-01-ptp-invoice-exceptions-workshop.md#00:16:10 |
