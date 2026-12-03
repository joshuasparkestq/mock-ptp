---
id: US-013
title: Send the finance controller exception reports
epic: EP-004
status: agreed
requirements: [REQ-011]
design: [SD-011]
spm_number: STRY0010030
---

## Story

As the finance controller, I want reports of exceptions by root cause and by supplier so that I can see where exceptions come from.

## Acceptance criteria

1. Given exception cases exist, when I open the report 'Exceptions by root cause', then cases are grouped by root cause.
2. Given exception cases exist, when I open the report 'Exceptions by supplier', then cases are grouped by supplier.
3. Given go-live, when the scheduled report runs, then I get both reports by email every week.
4. Given the first quarter after go-live ends, when an admin changes the schedule, then the reports arrive monthly.

## Notes

Scheduled report 'Finance exception report' (SD-011).

## Open questions

- Root cause values.
- Go-live date and who switches to monthly.
- Email or dashboard.
