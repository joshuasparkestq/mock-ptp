# Build

Fluent source for the two scoped apps, built with the ServiceNow SDK. Written by `/build` from stories on main.

| Folder | App | Scope | Design |
| --- | --- | --- | --- |
| mockco-ptp/ | Mockco PTP invoice exceptions | x_imap_mockco_ptp | SD-001 to SD-011 |
| mock-erp/ | Mock ERP (build and test only, DEC-004) | x_imap_mock_erp | SD-012 to SD-014 |

Build locally with `npx now-sdk build` in the app folder. Install to IMA2 only from main, with approval for each run. The install log is in `install-log.md`.

The SDK template's example code (a client script and business rule on the global incident table) was removed from both apps at setup.

## Set up on the instance after install

Credentials are never in code. After the first install of the ERP event flow (US-003, US-015), a person sets these up on IMA2:

1. Create the integration user. Give it the role `x_imap_mockco_ptp.integration` only and tick "Web service access only" (US-003 AC4).
2. Create a basic auth profile (`sys_auth_profile_basic`) with that user's credentials.
3. Set the property `x_imap_mock_erp.event_auth_profile` to the profile's sys_id. The property loads on first install only, so a reinstall keeps the value.

Until then, mock events post without credentials and are refused, so the match exception shows event status failed.
