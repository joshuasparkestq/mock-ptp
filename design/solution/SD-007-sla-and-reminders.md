---
id: SD-007
title: Three-day SLA and two-day buyer reminder
area: process
fit: configure
status: agreed
requirements: [REQ-005, REQ-012]
stories: [US-008, US-009]
---

## Design decision

An SLA of three working days runs on every case. A second SLA of two working days runs while a buyer owns the case. At two days the buyer gets a reminder, with their manager (`sys_user.manager`) copied. Ageing shows on the case and in the AP view.

## ServiceNow elements

| Element | Type | Notes |
| --- | --- | --- |
| Resolve within 3 working days | SLA definition | Schedule: 8-5 weekdays excluding holidays, to confirm |
| Buyer response 2 working days | SLA definition | Starts when assigned to a buyer, stops on buyer response |
| Buyer reminder | notification | To assignee, cc assignee's manager |

## Platform fit

Service level management is active (instance: IMA2 v_plugin id=com.snc.sla, read 2026-12-03). Schedules '8-5 weekdays' and '8-5 weekdays excluding holidays' exist (instance: IMA2 cmn_schedule nameLIKEweekday, read 2026-12-03). `sys_user.manager` is a reference field on IMA2 (instance: IMA2 sys_dictionary name=sys_user^element=manager, read 2026-12-03).

## Upgrade impact

None for configure.

## Open questions

- Mockco working-day calendar and time zone (the schedules on IMA2 have no time zone set).
- When the three-day clock starts and stops.
- What happens when the three-day target is missed.
- What counts as a buyer response; whether reminders repeat; whether other owners get reminders (REQ-012).

## Change history

| Date | Change | Source |
| --- | --- | --- |
| 2026-12-03 | Created | /design |
| 2026-12-03 | Stories linked: US-008, US-009 | /stories |
