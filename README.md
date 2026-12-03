# Mockco PTP invoice exceptions: engagement repo mock

A light demonstration of one idea: Claude Code as the central brain, with a git repo as the single source of truth for a ServiceNow implementation. Mockco and everything about it is fictional.

## Start

1. Unzip this folder and open a terminal in it.
2. Run `claude`.
3. Paste the first prompt from HANDOFF.md. Claude initialises git and commits the scaffold to main.

Optional: push to a private GitHub repo (`gh repo create --private --source . --push`). Claude will then open pull requests instead of asking you to merge locally.

## Demo script

Run these in order. After each step that creates a branch, look at the diff, then merge it yourself (`git merge <branch>` on main, or merge the pull request). That merge is the approval.

| Step | Type this | What it shows |
| --- | --- | --- |
| 1 | `/ingest inputs/meetings/2026-12-01-ptp-invoice-exceptions-workshop.md` | Workshop becomes the requirements baseline: decisions, requirements and actions, each citing a transcript timestamp |
| 2 | Review the branch, then merge it | Merge is approval; main is now the truth |
| 3 | `git tag requirements-v0.1` | A baseline you can compare against later |
| 4 | `/ingest inputs/meetings/2026-12-08-ptp-follow-up.md` | Updates and add-ins: a changed threshold, a new exception type, a routing change |
| 5 | `/ingest inputs/manual/2026-12-09-email-ap-lead.md` | Manual input goes through the same path |
| 6 | Merge both branches, then ask: "What changed since requirements-v0.1, and who asked for each change?" | Claude answers from git history with sources |
| 7 | `/design` | Solution design records drafted from agreed requirements |
| 8 | `/stories` | Stories with Given/When/Then acceptance criteria, linked back to design and requirements |
| 9 | `/publish-stories` | Dry run: SPM Table API payloads written to out/spm/ |
| 10 | `/render all` | Solution design document, requirements list and traceability matrix generated from main |
| 11 | Ask: "What did we agree about suspected duplicates, and when?" | One answer, with IDs and the transcript timestamp |

## Folders

| Folder | Holds |
| --- | --- |
| inputs/ | Raw inputs: meeting transcripts and manual notes |
| decisions/, actions/ | Decision log and actions |
| requirements/ | Requirement records |
| design/ | Process (Miro links), UX (Figma links) and solution design records |
| stories/ | Epics and stories |
| build/, integrations/, data/, tests/, runbook/ | Placeholders for later stages |
| docs/ | Generated documents (do not edit) |
| templates/ | Record templates and the SPM field mapping |
| tools/ | trace.py builds the traceability matrix |
| out/ | Dry-run outputs, not committed |

## Connecting real tools later

- **Fireflies:** add its MCP server to Claude Code, then `/ingest` a meeting by name instead of a file. See https://docs.fireflies.ai/getting-started/mcp-configuration
- **ServiceNow:** connect a developer instance through the ServiceNow SDK, then let `/design` check what the instance already provides.
