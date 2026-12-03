---
id: SD-010
title: App roles and access rules
area: roles-access
fit: configure
status: agreed
requirements: [REQ-004, REQ-008, REQ-009]
stories: [US-010, US-012]
---

## Design decision

Four app roles control access. AP agents work all cases. Buyers see and resolve only cases assigned to them through the portal. The finance approver approves variances. The integration role can only create cases through the API.

## ServiceNow elements

| Element | Type | Notes |
| --- | --- | --- |
| x_imap_mockco_ptp.ap_agent | role | Read and write all cases |
| x_imap_mockco_ptp.buyer | role | Read and resolve own assigned cases |
| x_imap_mockco_ptp.finance_approver | role | Approvals on cases |
| x_imap_mockco_ptp.integration | role | Create through SD-003 only |
| x_imap_mockco_ptp_exception ACLs | ACL | Table and field rules per role |

## Platform fit

Roles and ACLs are standard platform configuration in the app scope.

## Upgrade impact

None for configure.

## Open questions

- Whether procurement and the tax team need their own roles or use ap_agent.
- Whether requesters need a role.

## Change history

| Date | Change | Source |
| --- | --- | --- |
| 2026-12-03 | Created | /design |
| 2026-12-03 | Stories linked: US-010, US-012 | /stories |
