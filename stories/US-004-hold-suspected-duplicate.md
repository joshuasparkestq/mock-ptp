---
id: US-004
title: Hold a suspected duplicate in the ERP at once
epic: EP-003
status: agreed
requirements: [REQ-006, REQ-007]
design: [SD-004]
spm_number: STRY0010021
---

## Story

As the finance controller, I want a suspected duplicate held in the ERP as soon as its case exists so that payment never runs on it.

## Acceptance criteria

1. Given a new case with exception type suspected duplicate, when it is created, then ServiceNow calls the ERP to place a hold and sets ERP hold state to hold requested.
2. Given the ERP confirms the hold, when the response returns, then ERP hold state is held.
3. Given the hold call fails, when the response returns, then ERP hold state is hold failed and AP gets a notification.
4. Given a new case of any other exception type, when it is created, then no hold call is made.

## Notes

Flow 'Hold on suspected duplicate' with IntegrationHub action 'Place ERP hold' (REST step). IntegrationHub REST step entitlement is to verify on instance.

## Open questions

- ERP hold interface (endpoint, authentication).
- What happens after a failed hold, beyond alerting AP.
- Whether other exception types are ever held.
