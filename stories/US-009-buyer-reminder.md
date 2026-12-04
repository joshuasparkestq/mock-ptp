---
id: US-009
title: Remind slow buyers and copy their manager
epic: EP-004
status: agreed
requirements: [REQ-012]
design: [SD-007, SD-008]
spm_number: STRY0010026
---

## Story

As the AP lead, I want buyers reminded after two working days with their manager copied so that exceptions do not stall with buyers.

## Acceptance criteria

1. Given a case assigned to a buyer, when two working days pass without a buyer response, then the buyer gets a reminder and their manager is copied.
2. Given the buyer responds within two working days, when the response is recorded, then no reminder is sent.
3. Given a case assigned to a group, when two working days pass, then no buyer reminder is sent.

## Notes

SLA definition 'Buyer response 2 working days'. Notification 'Buyer reminder' to assignee, cc `sys_user.manager`.

## Open questions

- What counts as a buyer response.
- Whether reminders repeat.
- Behaviour when the buyer has no manager.
- Whether requesters also get reminders.
