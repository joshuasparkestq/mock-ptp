---
id: US-007
title: Approve variances above the threshold
epic: EP-003
status: agreed
requirements: [REQ-004]
design: [SD-006]
spm_number: STRY0010024
---

## Story

As the finance controller, I want to approve any variance above 10,000 pounds before the invoice is released so that large variances do not pass unchecked.

## Acceptance criteria

1. Given a case with variance amount above 10,000 pounds, when it is created, then an approval goes to the finance controller.
2. Given a case with variance amount of 10,000 pounds or less, when it is created, then no approval is requested.
3. Given the approval is rejected, when I view the case, then the invoice is not released.
4. Given an admin sets `x_imap_mockco_ptp.variance_threshold` to a new value, when the next case is created, then the new threshold applies.

## Notes

Property `x_imap_mockco_ptp.variance_threshold` = 10000 (GBP). Approval step in flow. Approver holds `x_imap_mockco_ptp.finance_approver`.

## Open questions

- Per invoice or per line.
- Which exception types carry a variance.
- Delegate approver when the finance controller is away.
- What happens to the case after a rejection.
