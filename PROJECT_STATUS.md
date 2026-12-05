# SynAirgy project status

Updated: 2026-12-05. Canonical development handoff.

<!-- progress-state {"checkpoint":"20261205T113922897405Z-cecc65b22734","source_digest":"018c6475aa4eeb847af6508dae477d8899de369ad9468dff64dfba3420252865"} -->

## Current task

Implemented and locally verified: comprehensive cybersecurity and AI security
services on the marketing home page and AI & Automation Lab. Ready to publish
through the existing GitHub Pages pipeline from main baseline
`61d341e2ceb3f58ec0b95edc6674ccb5945814ea`.

## Acceptance criteria

- Prominent home navigation/action and a dedicated security offer in AI Lab.
- Audit/pentest, model supply chain/backdoors, AI red teaming, agent/RAG/MCP
  security, malware cleanup, recovery, hardening and maintenance.
- Concrete deliverables: prioritized findings, agreed fixes and repeat testing.
- Scoped assessment and individual quote; no guarantee of finding every unknown
  model defect or cleaning arbitrary model weights, no invented certification.
- Working audit/cleanup brief presets, responsive branding, appropriate checks
  and verified existing Pages publication.

## Completed

- Recovered clean published main and prior checkpoint; no unknown checks or stale
  handoff. Python 3.12 and Node 24 remain the existing local toolchain.
- Added home cybersecurity navigation, action, AI Lab card copy and a prominent
  two-column security introduction in the established dark/green style.
- Added six detailed service scopes: audit/pentest; model files/weights/loaders;
  behavioral red teaming; agents/MCP/RAG; malware cleanup; recovery/hardening.
- Added report/fix/retest deliverables and an expandable explanation translating
  the owner's term "neurovirus" into concrete threat types and scoped checks.
- Added audit/cleanup request presets and security extras. Security briefs request
  systems/versions/symptoms; ordinary/local-AI briefs retain equipment/task prompts.
- Terminology checked against primary OWASP/Hugging Face references; see ADR
  `docs/decisions/0003-cybersecurity-service-offering.md`.
- Prior local AI offer remains published (product commit `2e38ad7ce045f792aeb52e88faa613aae05e60f0`,
  handoff `61d341e2ceb3f58ec0b95edc6674ccb5945814ea`). Three laboratories, routes,
  pricing and business runtime remain intact.

## Next step

Publish the reviewed source through the GitHub connection with an expected-head
ref update. Inspect the resulting Pages and both CI workflows and record their
identifiers and final outcomes before handoff.

## Blockers and questions

- No content or implementation blocker. Services use a manually agreed scope and
  individual estimate. This task advertises services and performs no client scan.
- In the preceding task direct custom-domain browsing returned
  ERR_HTTP2_PROTOCOL_ERROR and HTTP 503; supported preview and Pages worked.
  Direct custom-domain rendering has not been reverified in this task.
- Business runtime/Render/Telegram state was not inspected; marketing publication
  is not evidence that the commercial Lead Engine is running.

## Verification

Current source: `018c6475aa4eeb847af6508dae477d8899de369ad9468dff64dfba3420252865`.

- Source-bound site passed: `20261205T113636185203Z-45d1114409d8`.
- Source-bound architecture passed: `20261205T113636358660Z-e8a3f7e7bcc3`.
- Node syntax and git whitespace checks passed.
- Changed pages: unique IDs, all local assets/anchors and every brief preset passed.
- Browser preview: home/detail navigation, six service scopes, expandable threat
  explanation, audit and cleanup preset selection, combined security options,
  clipboard success and unchanged local-AI brief mode verified.
- Desktop and 390px-frame visual review passed. Both narrow pages have 375px
  content width equal to scroll width; security and deliverable grids stack.
  Mobile menu opens and closes when selecting the security navigation item.
- Existing public contact href matches shared configuration. No message was sent.
- Local engine/tooling suites were not rerun because runtime/tooling were unchanged;
  existing automatic CI will execute its configured checks on publication.

## External operations

- Repository: https://github.com/DaniilLaureanti/synairgy-ai-site
- Working branch: `codex/security-services`; expected main baseline
  `61d341e2ceb3f58ec0b95edc6674ccb5945814ea`.
- Pending: publish verified security offer through existing main/Pages; remote
  commit and workflow IDs are not yet assigned. Preserve any concurrent changes.
- Prior completed publication: local AI product Pages run `47514562218`;
  final metadata Pages `47514753180`, continuity `47514753888`, engine/site
  `47514753820` all succeeded.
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
