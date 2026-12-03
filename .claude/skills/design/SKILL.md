---
name: design
description: Draft ServiceNow solution design records for agreed requirements that have no design yet. Use after requirements are merged to main.
argument-hint: [optional REQ IDs]
---

Draft solution design for: $ARGUMENTS (if empty, every requirement on main that is not withdrawn and has no design record).

1. **Read** the requirements, decisions and existing design records on main.
2. **Group** requirements by area: platform fit, service model, data model, process, experience, roles and access, integrations, reporting.
3. **Draft one record per design decision** from templates/design-record.md, with the next free SD ID. Each record states:
   - Platform fit: out of the box, configure or customise, with the reason. Prefer what the platform already does.
   - The ServiceNow elements at design level: tables, fields, flows, notifications, roles, ACLs, integrations.
   - Upgrade impact for anything customised.
   - Open questions.
4. **Instance check.** Read IMA2 (see Instance in CLAUDE.md) before deciding platform fit. Use `now-sdk query --auth dev` only, never `exec`. Check, as relevant: active plugins and installed apps (`v_plugin`, `sys_store_app`, `sys_scope`), candidate tables and fields (`sys_db_object`, `sys_dictionary`), existing flows, groups, roles and user fields (for example `sys_user.manager`). State what you found in the record and cite it as `instance: IMA2 <table> <query>, read yyyy-mm-dd`. Mark anything you could not confirm as "to verify on instance".
5. **Link both ways.** Add the SD IDs to each requirement's `design` list and the REQ IDs to each record's `requirements` list.
6. **Branch and commit.** `design/<yyyy-mm-dd>-<slug>`, commit `design: <SD IDs>`.
7. **Report:** a table of SD ID | Area | Fit | Requirements covered, then open questions, then ask the user to review and merge.
