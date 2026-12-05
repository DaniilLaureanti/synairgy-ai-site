# SynAirgy project status

Updated: 2026-12-05. Canonical development handoff.

<!-- progress-state {"checkpoint":"20261205T112712160627Z-b8aab16df546","source_digest":"df8ffc712b5a2cf7dbf92abd6ef86c44ea24e6fa9a0edbfd4935f46cd392cbaa"} -->

## Current task

Implemented and locally verified: local AI hardware, setup and maintenance
services on the marketing home page and AI & Automation Lab. Ready to publish
through the existing GitHub Pages pipeline.

## Acceptance criteria

- Prominent home-page entry and navigation to a detailed local AI offering.
- Equipment selection, assembly and upgrades; setup on existing PCs or AI servers.
- Open/uncensored models, interfaces, documents, agents, creative workloads,
  optimization and maintenance, selected for the client's budget and use case.
- Existing brand and responsive layouts, working project brief and public contact.
- Individual estimate separating equipment and work; no invented service prices.
- Publish the reviewed source through the existing GitHub Pages pipeline and
  record actual check/deployment results.

## Completed

- Recovered a clean main at `8343133f76e342344d71d5c48530cd3b30e68ed3` and read
  instructions, architecture, prior checkpoint, check catalog and CI setup.
- Added the home-page local AI navigation/action, updated AI Lab card and a
  prominent two-column service introduction in the established green/dark theme.
- Added a detailed Lab section covering hardware, setup, open/uncensored models,
  RAG/agents, image/voice/video workloads and maintenance, plus budget guidance.
- Extended the existing project builder with local AI and maintenance choices,
  equipment/uncensored options, budget/hardware prompts, a working preset link,
  copy feedback and the existing public Instagram contact.
- Kept the three laboratories, public URLs, existing prices and business runtime.
  ADR: `docs/decisions/0002-local-ai-service-offering.md`.
- Existing shared development-handoff implementation remains intact (PR #5,
  merged as `903aa69b193725bd5243311c1f160f1630116e9a`).

## Next step

Publish the verified source tree through the existing GitHub connection, confirm
that main still matches the expected baseline, then inspect the resulting Pages
and CI runs. Record their identifiers and final outcomes before handoff.

## Blockers and questions

- No content or implementation blocker. New service scope is individually quoted.
- Direct browser loading of the custom domain initially returned
  ERR_HTTP2_PROTOCOL_ERROR; supported local browser preview worked. Verify actual
  Pages deployment and distinguish publication from direct custom-domain access.
- Cloud business runtime/Render/Telegram state was not inspected in this task.
  Marketing publication does not establish a running Lead Engine service.

## Verification

Current source: `df8ffc712b5a2cf7dbf92abd6ef86c44ea24e6fa9a0edbfd4935f46cd392cbaa`.

- Source-bound site check passed: run `20261205T112625770443Z-39a4766a3f5c`.
- Source-bound architecture check passed: run `20261205T112625928907Z-072984bc550d`.
- Node 24 syntax check and git whitespace checks passed.
- Changed pages have unique IDs and valid local asset/anchor targets.
- Browser preview: home action opens the detailed section; local AI request link
  selects the correct builder type; hardware and uncensored options appear in
  the brief; copy reports success; contact href matches the shared configuration.
- Desktop visual review and narrow 390px-frame review passed; inner content width
  375px equals scroll width on both pages. Home/detail grids collapse to one column.
  Mobile menu opens and closes when selecting the new local AI navigation item.
- Engine behavior was not changed; local engine/tooling suites were not rerun.
  Existing automatic CI will validate its configured checks on publication.

## External operations

- Repository: https://github.com/DaniilLaureanti/synairgy-ai-site
- Working branch: `codex/local-ai-services`; baseline main `8343133f76e342344d71d5c48530cd3b30e68ed3`.
- Pending: publish the reviewed tree to existing Pages source main; commit and run
  IDs are not known yet. Use a compare-and-swap ref update, preserving other work.
- No messages, new infrastructure, payments, DNS or commercial runtime changes.

## Business continuation after this task

SynAirgy Lead Engine researches sectors before admitting companies, tests several
sectors and later allocates 70% of new-company intake to evidenced profitable
sectors / 30% exploration. SQLite is the operational CRM; Telegram is the owner UI.
Notion documents: https://app.notion.com/p/3bafbfa23fa281a89898e4c565a22b68
The current Git runtime implements a modular FastAPI/SQLModel monolith and an
optional owner-only Telegram poller. Render configuration is prepared, not evidence
of a running service. `DELIVERY_READY` means a private ZIP exists, not a published
customer site. Read `lead-engine/CLOUD_LAUNCH.md` and `ARCHITECTURE.md` before launch.
Recheck current provider versions/prices and deployment ownership before acting.
