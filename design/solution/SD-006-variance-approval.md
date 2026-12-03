---
id: SD-006
title: Finance controller approval above 10,000 pounds
area: process
fit: configure
status: agreed
requirements: [REQ-004]
stories: [US-005, US-007]
---

## Design decision

When variance_amount exceeds the threshold, the flow asks the finance controller to approve before the invoice is released. The threshold is an app property set to 10,000 pounds, so it can change without code.

## ServiceNow elements

| Element | Type | Notes |
| --- | --- | --- |
| x_imap_mockco_ptp.variance_threshold | system property | Value 10000 (GBP) |
| Variance approval | flow approval step | Approver: finance controller |
| Finance approver | role | Holds the approval right |

## Platform fit

Flow Designer approvals are out of the box. A property follows the 8 December change from 5,000 to 10,000 pounds and makes the next change data only.

## Upgrade impact

None for configure.

## Open questions

- Per invoice or per line.
- Which exception types carry a variance.
- What release means, and whether it calls SD-004.
- Delegate approver when the finance controller is away.

## Change history

| Date | Change | Source |
| --- | --- | --- |
| 2026-12-03 | Created | /design |
| 2026-12-03 | Stories linked: US-005, US-007 | /stories |
