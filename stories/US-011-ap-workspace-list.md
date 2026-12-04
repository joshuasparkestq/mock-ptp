---
id: US-011
title: See all open exceptions in one workspace list
epic: EP-002
status: agreed
requirements: [REQ-009]
design: [SD-009]
spm_number: STRY0010028
---

## Story

As an AP agent, I want one list of all open exceptions that I can filter by type and supplier so that I can manage the whole queue.

## Acceptance criteria

1. Given I open the invoice exceptions workspace, when the list loads, then I see every open exception and no closed ones.
2. Given the list, when I filter by exception type, then only that type shows.
3. Given the list, when I filter by supplier, then only that supplier shows.
4. Given the list, when I view a row, then I see its SLA ageing.

## Notes

Workspace built in UI Builder, to verify on instance.

## Open questions

- Other columns or filters (ACT-002 spreadsheet columns not in repo).
