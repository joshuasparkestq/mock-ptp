---
id: US-012
title: Give each persona the right access
epic: EP-005
status: agreed
requirements: [REQ-004, REQ-008, REQ-009]
design: [SD-010]
spm_number: STRY0010029
---

## Story

As the platform owner, I want access controlled by app roles so that each persona sees only what they need.

## Acceptance criteria

1. Given a user with `x_imap_mockco_ptp.ap_agent`, when they open any case, then they can read and update it.
2. Given a user with `x_imap_mockco_ptp.buyer`, when they look for cases, then they see only cases assigned to them.
3. Given a user with `x_imap_mockco_ptp.finance_approver`, when a variance approval is raised, then they can approve or reject it.
4. Given the integration user with `x_imap_mockco_ptp.integration`, when it calls the exception API, then it can create a case and nothing else.

## Notes

ACLs on `x_imap_mockco_ptp_exception` per role (SD-010).

## Open questions

- Whether procurement and the tax team need their own roles.
- Whether requesters need a role.
