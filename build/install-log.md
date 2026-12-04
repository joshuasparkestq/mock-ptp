# Install log

One entry per install to IMA2. Newest first. Each install is built from main and approved by the user for that run.

## 2026-12-04: first install of both apps

| Item | x_imap_mockco_ptp | x_imap_mock_erp |
| --- | --- | --- |
| Version | 0.0.1 | 0.0.1 |
| Commit on main | 78a6db6 | 78a6db6 |
| Stories | US-001, US-002 | US-014 |
| App record | [sys_app 64c577e7](https://imapartnersdemo2.service-now.com/sys_app.do?sys_id=64c577e7fb6b46a994361106a99803a2) | [sys_app 4d3542c3](https://imapartnersdemo2.service-now.com/sys_app.do?sys_id=4d3542c39bd647d0a89336abebd83016) |
| Rollback | [50bb07c8](https://imapartnersdemo2.service-now.com/sys_rollback_context.do?sys_id=50bb07c83b85d7909eb373c5e4e45acb) | [b2ebcf4c](https://imapartnersdemo2.service-now.com/sys_rollback_context.do?sys_id=b2ebcf4c3b85d7909eb373c5e4e45aec) |
| ATF suite | [Mockco PTP invoice exceptions](https://imapartnersdemo2.service-now.com/sys_atf_test_suite.do?sys_id=363ead583307417b8b2721a780e1c2a5) | [Mock ERP](https://imapartnersdemo2.service-now.com/sys_atf_test_suite.do?sys_id=afd070cb91e4481996f158590451de26) |

### Checked on the instance

- Both scopes exist at version 0.0.1.
- `x_imap_mockco_ptp_exception` exists and extends Task. Number prefix IEX is set. Exception type and ERP hold state choices match SD-002. Root cause has no choices (REQ-011).
- The four mock ERP tables exist with the choice values in SD-012.
- Role `x_imap_mock_erp.admin` exists.
- Seed data loaded: 3 suppliers, 4 purchase orders (2 goods, 2 services), 4 invoices.
- ATF tests US-001, US-002 and US-014 exist in their suites.

Source: instance: IMA2 sys_app, sys_db_object, sys_choice, sys_number, sys_user_role, x_imap_mock_erp_* tables, sys_atf_test, sys_atf_test_suite, read 2026-12-04.

### Not done

- **ATF suites not run.** The CI/CD run API refused: `sn_atf.schedule.enabled` is false on IMA2 (`sn_atf.runner.enabled` is also false). Changing either is an instance-wide property, outside the app scope. Instance: IMA2 sys_properties nameSTARTSWITHsn_atf, read 2026-12-04.
- **No table ACLs for the mock ERP.** The four tables carry `create_access_controls=true` and `user_role=x_imap_mock_erp.admin`, but no `sys_security_acl` records exist for them. Install does not generate ACLs from these flags. Users without admin cannot reach the tables, and US-014's test user (mock ERP admin only) will likely fail its insert steps. Instance: IMA2 sys_security_acl nameSTARTSWITHx_imap, read 2026-12-04. Fix: add explicit ACL definitions in Fluent, on a build branch.
