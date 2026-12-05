# 0003 — Scoped cybersecurity and AI security services

Date: 2026-12-05. Status: accepted.

## Context

The owner requests a comprehensive cybersecurity offering, including testing,
hidden model vulnerabilities/backdoors, malware cleanup and AI-related threats.
The existing marketing site already presents individually scoped AI services.

## Options

- Market an automatic universal model/virus cleaner with guaranteed detection.
- Present manually scoped assessments, remediation and retesting within the
  existing AI Lab, with a prominent home entry and existing contact/brief flow.

## Decision

Use the second option. Distinguish model-file/loader malware, model poisoning
and trigger-based behavior, prompt injection, and agent/tool permissions.
Use the client's informal term "neurovirus" only alongside concrete threat types.
Offer model provenance and behavioral checks, trusted replacement/rebuild when
appropriate, device cleanup, hardening, report, fixes and repeat verification.
State that assessment covers agreed systems and tests; do not promise exhaustive
detection of unknown backdoors, arbitrary repair of model weights, a certification,
permanent protection or automatic fulfillment. No fixed service prices were supplied.

## Consequences

The three-lab model, existing routes, pricing, checkout and Lead Engine runtime
remain intact. Security is a service inquiry with a negotiated scope. This website
change performs no customer-system scan, exploitation or malware execution.

## Verification

Check home/detail navigation, security preset and brief options/copy, responsive
presentation, site/architecture checks and the existing Pages/CI deployment.

Terminology cross-checked against primary references:

- https://genai.owasp.org/llmrisk/llm01-prompt-injection/
- https://genai.owasp.org/llmrisk/llm042025-data-and-model-poisoning/
- https://huggingface.co/docs/hub/en/security-pickle
