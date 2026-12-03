---
id: US-001
title: Install the invoice exceptions app in its own scope
epic: EP-005
status: agreed
requirements: [REQ-010]
design: [SD-001]
spm_number: STRY0010018
---

## Story

As the platform owner, I want the invoice exceptions solution in one scoped app so that it can be installed, tested and removed without touching anything else on the instance.

## Acceptance criteria

1. Given the app is installed on IMA2, when I open the application list, then I see one app with scope `x_imap_mockco_ptp`.
2. Given the app is installed, when I review its contents, then every table, flow, page and role belongs to the app scope.
3. Given a new version is deployed, when the deploy finishes, then the app's ATF suite runs and its result is recorded.

## Notes

Built in Fluent from build/ on main. Deploy to IMA2 needs approval for each run (CLAUDE.md, Instance).

## Open questions

- Final app name is to confirm (SD-001).
