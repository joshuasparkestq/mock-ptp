---
id: SD-009
title: AP workspace view of open exceptions
area: experience
fit: configure
status: agreed
requirements: [REQ-009]
stories: [US-011]
---

## Design decision

AP works in a configurable workspace with one list of all open exceptions, filterable by exception type and supplier, showing SLA ageing.

## ServiceNow elements

| Element | Type | Notes |
| --- | --- | --- |
| Invoice exceptions | workspace (UI Builder) | One list page and the case record page |
| Open exceptions | list | Filters: exception_type, supplier. Columns include SLA ageing. |

## Platform fit

Workspace App Shell is installed (instance: IMA2 sys_scope scopeLIKEsn_app_shell_aw, read 2026-12-03). UI Builder was not confirmed by the plugin read: to verify on instance.

## Upgrade impact

None for configure.

## Open questions

- Other columns or filters needed. The AP lead shared the spreadsheet columns, but the list is not in the repo (ACT-002).

## Change history

| Date | Change | Source |
| --- | --- | --- |
| 2026-12-03 | Created | /design |
| 2026-12-03 | Stories linked: US-011 | /stories |
