# Install log

One entry per install to IMA2. Newest first. Each install is built from main and approved by the user for that run.

## 2026-12-10: blocked supplier exception type (change example)

| Item | x_imap_mockco_ptp | x_imap_mock_erp |
| --- | --- | --- |
| Version | 0.0.1 (reinstall) | 0.0.1 (reinstall) |
| Commit on main | 2a45a48 | 2a45a48 |
| Stories | US-002, US-003 | US-014 |
| Rollback | [ba2e1364](https://imapartnersdemo2.service-now.com/sys_rollback_context.do?sys_id=ba2e13643b8d9310a8f55cd643e45ab5) | [f35e1b24](https://imapartnersdemo2.service-now.com/sys_rollback_context.do?sys_id=f35e1b243b01d310a8f55cd643e45ad5) |

Change path: inputs/meetings/2026-12-10-ptp-follow-up-2.md#00:01:30, REQ-002 (PR #18), SD-002, SD-003, SD-012 (PR #19), US-002, US-003, US-006, US-014 (PR #20), SPM update of STRY0010019, STRY0010020, STRY0010023, STRY0010034, code (PR #21).

### Checked on the instance

- Choice `blocked_supplier` (Blocked supplier, sequence 70, active) exists on `x_imap_mockco_ptp_exception.exception_type` and `x_imap_mock_erp_match_exception.exception_type`.
- `ExceptionEventService` maps `blocked_supplier`.

Source: instance: IMA2 sys_choice element=exception_type^value=blocked_supplier and sys_script_include api_name=x_imap_mockco_ptp.ExceptionEventService, read 2026-12-10.

### Not done

- ATF suites not run: `sn_atf.schedule.enabled` is still false.
- No live blocked supplier event sent yet.

## 2026-12-04: ERP event flow (US-003, US-015)

| Item | x_imap_mockco_ptp | x_imap_mock_erp |
| --- | --- | --- |
| Version | 0.0.1 (reinstall) | 0.0.1 (reinstall) |
| Commit on main | 58c787c | 58c787c |
| Stories | US-003 | US-015 |
| Rollback | [7e042b04](https://imapartnersdemo2.service-now.com/sys_rollback_context.do?sys_id=7e042b043b8dd7909eb373c5e4e45a65) | [9f246b4c](https://imapartnersdemo2.service-now.com/sys_rollback_context.do?sys_id=9f246b4c3b45d790a8f55cd643e45add) |

### Checked on the instance

- Role `x_imap_mockco_ptp.integration` exists (sys_id 383c65cc58654d15a3d0fb49a997b3cf).
- `POST /api/x_imap_mockco_ptp/exception` is active and enforces the REST endpoint ACL "x_imap_mockco_ptp exception API", which grants the integration role only.
- Script includes `ExceptionEventService` and `MockErpEventSender` are active.
- REST message "Mockco PTP exception event" points at IMA2. Business rule "Send exception event" runs async on insert of a match exception.
- Property `x_imap_mock_erp.event_auth_profile` exists and is empty.
- ATF tests US-003 and US-015 sit in their app suites.

Source: instance: IMA2 sys_user_role, sys_ws_definition, sys_ws_operation, sys_security_acl, sys_security_acl_role, sys_script_include, sys_rest_message, sys_script, sys_properties, sys_atf_test, sys_atf_test_suite_test, read 2026-12-04.

### Live check, US-015 to US-003

After a person set up the integration user, basic auth profile and property, one match exception was created on MINV-1001 (price mismatch, 42.50) with an approved script ([execution history](https://imapartnersdemo2.service-now.com/sys_script_execution_history.do?sys_id=62e5eb043bc5d790a8f55cd643e45a09), [rollback](https://imapartnersdemo2.service-now.com/sys_rollback_context.do?sys_id=eae527043bc5d790a8f55cd643e45a07)). The mock posted the event, set event status sent and stored case number IEX0001001. The case holds MINV-1001, MPO-2001, Mock Supplier A, price mismatch and 42.50, and was created by mockco.ptp.integration. Instance: IMA2 x_imap_mock_erp_match_exception sys_id=2ee5eb043bc5d790a8f55cd643e45a19 and x_imap_mockco_ptp_exception number=IEX0001001, read 2026-12-04.

### Not done

- ATF suites not run: `sn_atf.schedule.enabled` is still false.
- Mock ERP table ACLs (ACT-003).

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
