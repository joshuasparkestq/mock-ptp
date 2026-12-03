---
id: SD-004
title: Outbound hold and release through an IntegrationHub action
area: integrations
fit: configure
status: agreed
requirements: [REQ-006, REQ-007]
stories: [US-004, US-005]
---

## Design decision

A Flow Designer flow places a hold in the ERP as soon as a suspected duplicate case is created. A second action releases the hold. Both use an IntegrationHub action with a REST step, built in the app scope. The case shows the hold state.

## ServiceNow elements

| Element | Type | Notes |
| --- | --- | --- |
| ERP connection | connection and credential alias | In the app scope |
| Place ERP hold | IntegrationHub action (REST step) | Called on create for suspected duplicates |
| Release ERP hold | IntegrationHub action (REST step) | Called when release is approved or the case clears |
| Hold on suspected duplicate | flow | Sets erp_hold_state to held or hold failed |
| Hold failed | notification | To AP, if the hold call fails |

## Platform fit

Flow Designer and IntegrationHub designer are active (instance: IMA2 v_plugin idINcom.glide.hub.flow_engine, read 2026-12-03; instance: IMA2 v_plugin nameLIKEIntegrationHub, read 2026-12-03). The REST step plugin was not confirmed by the read: to verify on instance. This follows DEC-002.

## Upgrade impact

None for configure.

## Open questions

- What triggers a release (REQ-007).
- Who confirms or clears a suspected duplicate (REQ-006).
- What happens when the hold call fails, beyond alerting AP (REQ-006).
- Whether holds also apply to other exception types (REQ-007).
- ERP hold and release interface (endpoint, authentication).
- IntegrationHub REST step entitlement on IMA2: to verify on instance.

## Change history

| Date | Change | Source |
| --- | --- | --- |
| 2026-12-03 | Created | /design |
| 2026-12-03 | Stories linked: US-004, US-005 | /stories |
