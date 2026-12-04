---
id: US-008
title: Track the three working day target
epic: EP-004
status: agreed
requirements: [REQ-005]
design: [SD-007]
spm_number: STRY0010025
---

## Story

As an AP agent, I want each exception timed against three working days so that I can see what is ageing.

## Acceptance criteria

1. Given a new case, when it is created, then a three working day SLA starts.
2. Given an open case, when I view it, then I see time left and whether it has breached.
3. Given the SLA schedule, when time is counted, then only working hours on the agreed schedule count.

## Notes

SLA definition 'Resolve within 3 working days' on schedule '8-5 weekdays excluding holidays', to confirm.

## Open questions

- Mockco calendar and time zone.
- When the clock stops.
- What happens on breach.
