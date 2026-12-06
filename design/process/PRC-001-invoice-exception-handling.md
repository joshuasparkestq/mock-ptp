---
id: PRC-001
title: Invoice exception handling
status: agreed
master: Miro
board: https://miro.com/app/board/uXjVEGe_Pdg=/
as_is_frame: https://miro.com/app/board/uXjVEGe_Pdg=/?moveToWidget=3458764692588623879
to_be_frame: https://miro.com/app/board/uXjVEGe_Pdg=/?moveToWidget=3458764692588666891
source: inputs/meetings/2026-11-26-ptp-process-mapping.md
requirements: [REQ-001, REQ-002, REQ-003, REQ-004, REQ-005, REQ-006, REQ-007, REQ-008, REQ-009, REQ-010, REQ-011, REQ-012, REQ-013]
---

## Summary

How Mockco handles an invoice that fails matching in the ERP: today (as-is) and in ServiceNow (to-be). Mapped in the process mapping workshop on 26 November 2026. Miro is the master; this file holds the step lists and links. Requirements were set against the to-be map in the design workshop on 1 December 2026.

## As-is steps

| Step | Lane | Step | Source |
| --- | --- | --- | --- |
| AS-01 | ERP | Invoice fails matching | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:01:45 |
| AS-02 | ERP | Exception email to AP shared mailbox | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:01:45 |
| AS-03 | AP clerk | Read mailbox each morning | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:03:10 |
| AS-04 | AP clerk | Copy each exception into the spreadsheet by hand | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:03:10 |
| AS-05 | AP clerk | Decide owner by type | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:04:20 |
| AS-06 | AP clerk | Look up PO in ERP, email the owner | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:05:40 |
| AS-07 | Owner | Reply when they can | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:06:55 |
| AS-08 | AP clerk | Chase, then escalate to the owner's manager | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:08:05 |
| AS-09 | Owner | Fix and email back | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:09:30 |
| AS-10 | AP clerk | Update the spreadsheet | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:09:30 |
| AS-11 | Finance controller | Approve big variances by email | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:10:40 |
| AS-12 | ERP team | Block a suspected duplicate on request | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:12:00 |
| AS-13 | AP clerk | Release the invoice in the ERP by hand, close the row | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:14:20 |
| AS-14 | AP | Build the monthly report from the spreadsheet by hand | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:15:30 |

## Pain points

| Pain point | As-is steps | Answered by | Source |
| --- | --- | --- | --- |
| Every exception retyped | AS-03, AS-04 | TB-01, TB-02 | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:03:10 |
| Ownership lives in people's heads | AS-05 | TB-03 | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:04:20 |
| Emails ignored, chasing by hand | AS-07, AS-08 | TB-06, TB-07 | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:06:55 |
| Approval recorded only in an inbox | AS-11 | TB-08 | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:10:40 |
| Payment can run before a duplicate is blocked; a duplicate was paid | AS-12 | TB-04, TB-05 | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:12:00, #00:13:15 |
| Release done by hand | AS-13 | TB-09, TB-10 | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:14:20 |
| Monthly report takes most of a day, numbers not trusted | AS-14 | TB-12 | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:15:30 |
| No view of what is ageing | AS-10 | TB-11 | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:16:45 |

## To-be steps

| Step | Lane | Step | Requirements | Source |
| --- | --- | --- | --- | --- |
| TB-01 | ERP | Invoice fails matching, event sent to ServiceNow | REQ-001 | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:18:40 |
| TB-02 | ServiceNow | Case created, no retyping | REQ-001, REQ-002 | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:19:50 |
| TB-03 | ServiceNow | Routed to the owner by type | REQ-003 | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:19:50 |
| TB-04 | ServiceNow | Suspected duplicate: hold placed in the ERP | REQ-006 | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:22:15 |
| TB-05 | ERP | Invoice on hold | REQ-006 | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:22:15 |
| TB-06 | Owner | Resolve from the email or a simple page | REQ-008 | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:21:05 |
| TB-07 | ServiceNow | Reminder if no action | REQ-012 | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:08:05 |
| TB-08 | Finance controller | Approve variance over threshold, recorded | REQ-004 | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:22:15 |
| TB-09 | ServiceNow | Release sent to the ERP | REQ-007 | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:23:30 |
| TB-10 | ERP | Invoice released | REQ-007 | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:23:30 |
| TB-11 | AP lead | Workspace: open cases, ageing, resolution target | REQ-009, REQ-005 | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:24:40 |
| TB-12 | Finance controller | Monthly report produced | REQ-011 | inputs/meetings/2026-11-26-ptp-process-mapping.md#00:24:40 |

REQ-010 (platform first) and REQ-013 (mock ERP for build and test) apply to every step.

## Open questions

- Who works blocked supplier cases (REQ-003, ACT-004). Added after follow-up 2.
- ERP hold and release interface (REQ-006, REQ-007).
- How a services PO is identified (REQ-003).
- Root cause values (REQ-011).
- TB-07 (reminder) has no to-be statement in this workshop; it answers the chasing pain point and REQ-012 came from a later input.

## Change history

| Date | Change | Source |
| --- | --- | --- |
| 2026-11-26 | Created from the process mapping workshop. Maps drawn in Miro. | inputs/meetings/2026-11-26-ptp-process-mapping.md |
