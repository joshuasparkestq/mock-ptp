---
id: ACT-003
title: Add access rules to the mock ERP tables
status: open
owner: Build lead (TQ IMA)
due: not set
source: inputs/manual/2026-12-04-mock-erp-acl-later.md
---

## Action

Add explicit ACL definitions for `x_imap_mock_erp.admin` on the four mock ERP tables in `build/mock-erp`, on a build branch, then install again. Done when the access rules exist on IMA2 and the US-014 test passes as a mock ERP admin who is not a full admin.

Deferred by the engagement lead on 4 December 2026. No due date was given.

## Open questions

- Due date not set.
- Whether to turn on `sn_atf.schedule.enabled` on IMA2 so suites can run after each install, or keep running them by hand (build/install-log.md).

## Outcome

Filled in when closed, with the source that closed it.
