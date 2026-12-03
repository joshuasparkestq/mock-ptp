---
id: SD-011
title: Root cause and supplier reports on a schedule
area: reporting
fit: configure
status: agreed
requirements: [REQ-011]
stories: [US-013]
---

## Design decision

Two reports on the exception table, by root cause and by supplier, are emailed to the finance controller. They run weekly for the first quarter after go-live, then monthly.

## ServiceNow elements

| Element | Type | Notes |
| --- | --- | --- |
| Exceptions by root cause | report | Group by root_cause |
| Exceptions by supplier | report | Group by supplier |
| Finance exception report | scheduled report | Weekly, then switched to monthly after the first quarter |

## Platform fit

Platform reporting covers this. Performance Analytics is active (instance: IMA2 v_plugin id=com.snc.pa, read 2026-12-03) but not needed for two scheduled reports.

## Upgrade impact

None for configure.

## Open questions

- Root cause values (see SD-002).
- Who switches the schedule from weekly to monthly, and the go-live date.
- Delivery format (email or dashboard).

## Change history

| Date | Change | Source |
| --- | --- | --- |
| 2026-12-03 | Created | /design |
| 2026-12-03 | Stories linked: US-013 | /stories |
