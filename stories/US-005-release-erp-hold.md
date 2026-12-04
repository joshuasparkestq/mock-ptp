---
id: US-005
title: Release an ERP hold
epic: EP-003
status: agreed
requirements: [REQ-007, REQ-004]
design: [SD-004, SD-006]
spm_number: STRY0010022
---

## Story

As an AP agent, I want ServiceNow to release the ERP hold when an exception is cleared so that valid invoices can be paid.

## Acceptance criteria

1. Given a case with ERP hold state held, when release is triggered, then ServiceNow calls the ERP to release and sets ERP hold state to release requested.
2. Given the ERP confirms the release, when the response returns, then ERP hold state is released.
3. Given a case whose variance needs approval, when approval is not yet given, then release cannot be triggered.

## Notes

IntegrationHub action 'Release ERP hold' (SD-004). Approval gate from SD-006.

## Open questions

- What triggers a release (REQ-007).
- Who clears a suspected duplicate (REQ-006).
- Whether release means the ERP release in REQ-004.
