---
name: publish-stories
description: Dry run of publishing approved stories from main to ServiceNow SPM. Writes Table API payloads to out/spm/ and calls no instance.
disable-model-invocation: true
---

Prepare SPM payloads for stories on main. This is a dry run: do not call any instance.

1. **Check you are on main** and the working tree is clean. Stories on main are approved, because merging is approval.
2. **Select** every story and epic on main that is not withdrawn and has an empty `spm_number`.
3. **Map** each one using templates/spm-mapping.md.
4. **Write** one JSON file per record to `out/spm/<ID>.json` in this shape:
   ```json
   {
     "repo_id": "US-001",
     "action": "create or update, matched on repo_id",
     "request": { "method": "POST", "path": "/api/now/table/rm_story" },
     "body": { "short_description": "...", "description": "...", "acceptance_criteria": "..." },
     "to_confirm_on_instance": ["..."]
   }
   ```
5. **Report:** a table of ID | Table | Action | File, then the fields still to confirm on the instance.

In a live engagement this step runs in the pipeline after each merge, with credentials the agent never holds, and writes the SPM number back.
