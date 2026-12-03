---
id: SD-001
title: Build a custom scoped app for invoice exceptions
area: platform-fit
fit: customise
status: agreed
requirements: [REQ-010]
stories: [US-001]
---

## Design decision

Invoice exceptions run in one custom scoped app, `x_imap_mockco_ptp` (Mockco PTP invoice exceptions), built in Fluent with the ServiceNow SDK and installed on IMA2. The app does not use the AP Operations products already on the instance.

## ServiceNow elements

| Element | Type | Notes |
| --- | --- | --- |
| `x_imap_mockco_ptp` | app scope | Vendor prefix `imap`. Scope name is free on IMA2. |
| Fluent source in build/ | app source | Built and deployed from main only |
| ATF suite | test | One suite for the app, run after every deploy |

## Platform fit

REQ-010 asks us to check what the instance provides before building custom tables. The check found that IMA2 already has AP Operations installed:

- Invoice Case Management (`sn_ap_cm`, 13.0.1) with table `sn_ap_cm_ap_case` (Invoice case, extends Finance Case). instance: IMA2 sys_scope scopeLIKEsn_ap, read 2026-12-03; instance: IMA2 sys_db_object nameSTARTSWITHsn_ap_, read 2026-12-03
- Accounts Payable Invoice Processing (`sn_ap_apm`, 13.0.1) with `sn_ap_apm_exception` (Invoice exception), exception definitions, tolerance rules and variance fields. Same reads.
- Finance Case Management (`sn_fin_ops`) and Finance Operations Workspace (`sn_fin_ops_ws`). instance: IMA2 sys_scope scopeLIKEsn_fin, read 2026-12-03

These products would cover much of REQ-001, REQ-002 and REQ-009 out of the box. TQ IMA chose a custom scoped app instead, to keep this engagement self-contained and independent of other configuration on the shared demo instance (source: inputs/manual/2026-12-03-custom-app-direction.md). `sn_ap_cm_ap_case` on IMA2 already carries other custom fields, which supports keeping clear of it.

Fit is customise because every table, flow and page is new.

## Upgrade impact

Low. The app extends Task and uses Flow Designer, SLAs, Service Portal and reporting. It changes nothing in other scopes. Re-run the ATF suite after each family upgrade, and check the Task fields the app relies on.

## Open questions

- In a live engagement, the Mockco platform owner would accept the decision not to use AP Operations against REQ-010, and the licence position for AP Operations would be checked. Not needed for this mock.
- Scope length and naming: `x_imap_mockco_ptp` is free on IMA2 (instance: IMA2 sys_scope scope=x_imap_mockco_ptp, read 2026-12-03). The final app name is to confirm.

## Change history

| Date | Change | Source |
| --- | --- | --- |
| 2026-12-03 | Created | /design |
| 2026-12-03 | Stories linked: US-001 | /stories |
