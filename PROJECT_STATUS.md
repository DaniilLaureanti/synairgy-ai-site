# SynAirgy project status

Updated: 2026-12-05. Canonical development handoff.

<!-- progress-state {"checkpoint":"20261205T125520566967Z-c3f37a2352a8","source_digest":"f43c9e830b2de2c0606aea7f4e17ffae7909805e1648f8049de0be766e89ab04"} -->

## Current task

English public-site conversion is implemented and browser-verified, ready to
publish. HTTPS warning repair remains pending authenticated Pages administration.
Baseline main: `8224c2fa711dd0b0680d7c7adaeacae0a6b955fb`.

## Acceptance criteria

- English across home, Sound, Film & Visual and AI Lab, including metadata,
  accessible labels, service descriptions, modals, calculators and copied briefs.
- Preserve service IDs, prices, packages and existing route/interaction behavior.
- Legacy English URL redirects to the current site instead of old branding.
- Appropriate public-language/mixed-content tests and verified Pages publication.
- Diagnose and repair custom-domain HTTPS; verify actual settings/certificate and
  HTTP redirect, or record the exact authentication/provider blocker.

## Completed

- Recovered clean main, saved checkpoint and architecture. No unknown checks.
- Translated static and dynamic public copy across all main pages, Sound service
  data, microphone descriptions, cart, modals, toasts, visual/AI/security briefs,
  accessible labels, metadata, legacy canvas text and SVG text.
- Set English document language. Legacy index-en.html redirects to current home.
  Sound numeric prices use English currency formatting; numeric values are intact.
- Added regression checks for English public copy, document language, mixed
  content, valid brief presets and the legacy route. ADR 0004 records the decision.
- Existing local AI/cybersecurity offers and three-lab visual identity retained.

## Next step

Publish the reviewed English source through the existing GitHub connection,
verify Pages/CI, then complete browser authentication for Pages settings and
inspect custom-domain certificate/HTTPS enforcement. Finish independent work
before requesting the missing authenticated step.

## Blockers and questions

- GitHub connector cannot access the Pages settings API endpoint. Browser Pages
  settings show logged-out GitHub/404 with a Sign in link. GitHub CLI is installed
  but has no authenticated account. No credential was read or copied.
- Local DNS resolution failed in this environment and the web reader could not
  retrieve public DNS JSON. These are inspection limits, not verified DNS facts.
- The user screenshot shows Chrome reporting that synairgy.ai does not support a
  secure connection. Do not bypass the warning or weaken TLS validation.
- HTTPS is not yet fixed or verified; no Pages, DNS or certificate setting changed.

## Verification

Current source: `f43c9e830b2de2c0606aea7f4e17ffae7909805e1648f8049de0be766e89ab04`.

- Source-bound site passed: `20261205T125416110230Z-b82dda462cc9`.
- Source-bound architecture passed: `20261205T125416262881Z-0458ec4188fb`.
- JS syntax and git whitespace checks passed. All public HTML IDs and local
  asset/anchor references passed. Public source check finds no Cyrillic in
  HTML/JS/CSS/SVG and rejects HTTP asset URLs.
- Compared pre/post Sound data in isolated Node contexts: service IDs and numeric
  prices, package prices/selections and microphone models/groups are identical.
- Browser: Sound service modal, two-service cart (EUR 60 + EUR 250 = EUR 310),
  English request/copy feedback and microphone search passed. Visual choices and
  copied brief passed. AI audit/cleanup/local-AI modes and English copy passed.
- Legacy index-en.html redirects to current English home. Home and Sound narrow
  390px frames have 375px content/scroll width and no visible Russian copy.
- Local engine/tooling suites not rerun because runtime/tooling were unchanged;
  existing automatic CI will execute its configured checks on publication.

## External operations

- Repository: https://github.com/DaniilLaureanti/synairgy-ai-site
- Working branch: `codex/english-site-https`; expected main baseline
  `8224c2fa711dd0b0680d7c7adaeacae0a6b955fb`.
- Pending: publish English source through existing main/Pages; remote commit/run
  IDs not assigned yet. Preserve concurrent changes with an expected-head update.
- Pending: authenticated Pages administration at
  https://github.com/DaniilLaureanti/synairgy-ai-site/settings/pages
- Prior security offer product `e3ca21d106fca4a4555422dd1962a3e704cc1c83`;
  Pages `47515592901`, continuity `47515593225`, engine/site `47515593259` passed.
- No messages, new infrastructure, payments or commercial runtime changes.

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
