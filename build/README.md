# Build

Fluent source for the two scoped apps, built with the ServiceNow SDK. Written by `/build` from stories on main.

| Folder | App | Scope | Design |
| --- | --- | --- | --- |
| mockco-ptp/ | Mockco PTP invoice exceptions | x_imap_mockco_ptp | SD-001 to SD-011 |
| mock-erp/ | Mock ERP (build and test only, DEC-004) | x_imap_mock_erp | SD-012 to SD-014 |

Build locally with `npx now-sdk build` in the app folder. Install to IMA2 only from main, with approval for each run. The install log is in `install-log.md`.

The SDK template's example code (a client script and business rule on the global incident table) was removed from both apps at setup.
