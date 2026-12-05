# SynAirgy project status

Updated: 2026-12-05. Canonical development handoff.

<!-- progress-state {"checkpoint":"20261205T112914730013Z-eadfb0d68f34","source_digest":"df8ffc712b5a2cf7dbf92abd6ef86c44ea24e6fa9a0edbfd4935f46cd392cbaa"} -->

## Current task

Completed and published: local AI hardware, setup and maintenance services on
the marketing home page and AI & Automation Lab. Product commit
`2e38ad7ce045f792aeb52e88faa613aae05e60f0`; existing Pages and both CI workflows
completed successfully.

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

No implementation work remains for this request. For further work fetch main and
run `python scripts/progress.py resume`. If direct public access is investigated,
check custom-domain availability separately; do not redeploy the identical source
or change DNS solely because this environment could not open the domain.

## Blockers and questions

- No content or implementation blocker. New service scope is individually quoted.
- Direct custom-domain browsing returned ERR_HTTP2_PROTOCOL_ERROR before and
  after publication; an independent HTTP request returned 503. Supported preview
  worked and Pages deployment succeeded. Direct public-domain rendering remains
  unverified from this environment; no DNS/hosting configuration was changed.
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
  Published commit CI completed successfully: Development continuity run
  `47514562918` and SynAirgy Lead Engine run `47514562968` (engine/site job).
- GitHub Pages run `47514562218` completed successfully, including build, deploy
  and report-build-status jobs. Published tree `b714497fe7af929a8284a16007128d06c45455c0`
  exactly matches the reviewed local tree. This final handoff only changes status
  and journal; the validated product source fingerprint remains unchanged.

## External operations

- Repository: https://github.com/DaniilLaureanti/synairgy-ai-site
- Completed: compare-and-swap publication to main from baseline
  `8343133f76e342344d71d5c48530cd3b30e68ed3` to product commit
  `2e38ad7ce045f792aeb52e88faa613aae05e60f0`. Fetched main into a clean local checkout.
- Completed Pages: https://github.com/DaniilLaureanti/synairgy-ai-site/actions/runs/47514562218
- Completed continuity CI: https://github.com/DaniilLaureanti/synairgy-ai-site/actions/runs/47514562918
- Completed engine/site CI: https://github.com/DaniilLaureanti/synairgy-ai-site/actions/runs/47514562968
- No unresolved product publication operation. A following metadata-only handoff
  commit may trigger ordinary CI/Pages on identical product sources; inspect by
  its HEAD if needed rather than confusing it with the specifically verified runs.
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
