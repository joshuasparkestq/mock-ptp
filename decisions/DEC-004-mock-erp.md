---
id: DEC-004
title: Build against a mock ERP until Mockco confirms its interface
status: agreed
date: 2026-12-04
owner: Engagement lead (TQ IMA)
source: inputs/manual/2026-12-04-mock-erp.md
affects: [REQ-013, REQ-001, REQ-003, REQ-006, REQ-007]
---

## Decision

The ERP integrations are built and tested against a mock ERP in a separate scoped app, `x_imap_mock_erp`, on IMA2. The mock is removed when Mockco's real ERP is connected. The exceptions app does not change when that happens, apart from its connection settings.

## Context

The stories that depend on the ERP (US-003 to US-006) were blocked by open questions on event format, the hold interface and how to find the buyer and requester. TQ IMA chose not to skip them. Everything in the mock is an assumption for build and test. It does not answer Mockco's open questions.

## Change history

| Date | Change | Source |
| --- | --- | --- |
| 2026-12-04 | Created | inputs/manual/2026-12-04-mock-erp.md |
