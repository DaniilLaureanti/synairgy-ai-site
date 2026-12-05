# 0004 — English public site and HTTPS repair

Date: 2026-12-05. Status: accepted.

## Context

The owner requests English across the entire marketing site and repair of the
browser warning that the custom domain does not support a secure connection.
The current home and labs mix Russian and English; index-en.html is an obsolete
Clockwork page. Dynamic Sound Lab text and generated briefs need translation too.

## Decision

Use English as the single public language. Translate semantic HTML, metadata,
accessible labels, placeholders, service data, modals, calculator feedback and
copied/shared requests. Preserve IDs, numeric pricing and the current buildless
architecture. Redirect the legacy index-en.html route to the current home.
Keep private operational engine language and historical documentation unchanged.

Repair TLS at the existing GitHub Pages/custom-domain configuration. Inspect
actual settings/DNS before changing them; prefer GitHub's automatic certificate
and HTTPS enforcement. Do not bypass browser certificate warnings or weaken
validation. No paid certificate or hosting migration is authorized or needed.

## Consequences

Existing bookmarks/routes and service calculators remain useful. Add a public
language regression check. Authentication may block Pages/DNS administration;
complete independent translation and publication before requesting that step.

## Verification

Check all public text sources for Cyrillic, English language/metadata and mixed
content; run site/architecture checks and test all three Lab interactions and
responsive layouts. Verify publication and HTTPS/redirect separately.

Reference: https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https
