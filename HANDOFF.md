# Handoff from the planning conversation

Carried over from a claude.ai planning conversation on 3 December 2026. The full method is written up in the doc "Engagement repo method for ServiceNow delivery": https://claude.ai/artifact/9SeSsKc3i495kj28vDYkWh

## What was agreed

- **Claude Code is the central brain.** It reads inputs, drafts changes and builds outputs. People approve.
- **One private git repo per engagement is the source of truth.** Requirements, decisions, solution design, stories, build code, tests and runbooks live here as plain text with stable IDs.
- **Inputs.** Design workshops (Fireflies transcripts) set the requirements baseline. Follow-up meetings bring updates and add-ins. Manual input covers typed notes, emails, client feedback and direct edits.
- **The pull request is the approval gate.** Merging into main makes a change true. It gives review of the exact change, an audit trail and a one-step undo. Sign-offs are tagged, for example `design-v1.0`.
- **Solution design** sits between requirements and stories. The solution architect is the design authority. The client's Solution Design Document is generated from the records.
- **Stories are written in git and published to SPM on merge** through the Table API, matched by repo ID. Git owns content; SPM owns delivery fields (state, sprint, assignee, points).
- **Integrations are built on the platform.** Catalogue and specs in the repo, Fluent for REST Messages and Scripted REST APIs, IntegrationHub for flow-based integrations, ATF for inbound tests. No Postman.
- **Tools around the brain:** Fireflies (meetings), Miro (process design), Figma (UX), ServiceNow SDK (Fluent build, instance reads), SharePoint (issued documents).

## Scope of this mock

- Demonstrate the brain and git storage theory only. Keep it light: no hooks, no blocking.
- Fictional client Mockco, process: purchase-to-pay invoice exceptions.
- No ServiceNow instance. Publishing to SPM is a dry run that writes JSON payloads.

## First prompt to paste into Claude Code

> Read CLAUDE.md and HANDOFF.md. If this folder is not a git repo yet, run `git init -b main`, add everything and commit it as "Scaffold engagement repo". Then tell me in five short bullets how you will work in this repo. Do not create any records yet.

Then follow the demo script in README.md.
