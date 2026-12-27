# Security evidence checklist

Use only the sections relevant to the target. Record the source, route or file, actor, environment, and verification method for every finding. A checklist item is a question to investigate, not a defect by itself.

## Scope and trust boundaries

- Identify public and authenticated entry points, roles, tenant boundaries, sensitive data, privileged operations, and external services.
- Trace user-controlled data and identity through API handlers, workers, database queries, storage, exports, and callbacks.
- Mark which evidence is repository-only, local test, authorized staging, or production observation. Do not infer runtime settings from source defaults.

## Authentication and sessions

- Check credential verification, recovery and enrollment flows, MFA where relevant, throttling, and account enumeration behavior.
- Check token/session creation, storage, expiration, revocation, rotation, cookie flags, CSRF exposure, and privilege changes after authentication.
- Verify that authentication is enforced on each server-side route and background entry point that needs it.

## Authorization and data isolation

- Check object, property, function, and administrative authorization separately.
- Test deny paths for missing identity, wrong role, wrong owner, wrong tenant, changed identifiers, and stale permissions using local or explicitly authorized test data.
- Verify that list, search, export, batch, realtime, and job paths apply the same ownership boundary as detail views.
- Check that request fields cannot overwrite trusted owner, tenant, role, status, or financial fields.

## Input, output, and execution boundaries

- Trace values into SQL/ORM, shell/process, templates/HTML, file paths, XML parsers, deserializers, redirects, and URL fetches.
- Verify parameterization, context-aware output encoding, schema and business-rule validation, safe file handling, and allowlisted destinations where appropriate.
- For user-directed server requests, inspect DNS/IP resolution, redirects, protocol/port restrictions, and private or link-local destination protections.
- Check parser errors and exceptional paths for unsafe fallback behavior or sensitive diagnostic output.

## APIs, abuse, and third-party data

- Check payload and response field minimization, pagination ceilings, rate and concurrency controls, request size/time limits, and costly business flows.
- Treat external API responses, webhooks, model outputs, and queued messages as untrusted; check signatures or identity, schema, replay handling, and redirect behavior where relevant.
- Check webhook authentication and retry/idempotency behavior without sending live events.

## Secrets, data, and cryptography

- Search for secret-shaped values without displaying them; inspect ignore rules, tracked history only when authorized, build logs, examples, client bundles, and environment exposure.
- Verify least-privilege secret access, clear rotation/revocation guidance, and separation of public configuration from credentials.
- Check sensitive data minimization, encryption and key handling at the relevant boundaries, retention/deletion paths, and accidental exposure in errors, telemetry, and logs.
- Confirm logging supports investigation without recording passwords, tokens, full payment data, or unnecessary personal data.

## Dependencies, CI, and deployment

- Inspect lockfiles and available advisory results; verify the affected component and reachable path before ranking a vulnerability.
- Review workflow triggers, token permissions, third-party action references, untrusted build inputs, artifact handling, secret masking, and release permissions.
- Inspect available configuration for debug mode, unsafe defaults, public resources, CORS, transport settings, security headers, and excessive service roles.
- Distinguish an issue in a repository file from a confirmed live cloud or production state.

## AI and agent features (when present)

- Treat direct and indirect prompt content, retrieved text, tool responses, and model output as untrusted data.
- Verify that authorization and policy checks execute outside the model and on the server for each tool action and data request.
- Check least privilege, per-user data isolation, tool allowlists, output validation, confirmation for high-impact actions, and auditability.
- Do not use a small prompt suite to claim prompt-injection immunity or model safety.

## Verification notes

- Record exact commands and versions for existing checks; do not install or run scanners on live targets without scope and authorization.
- Record negative tests and expected denials for permission boundaries.
- Mark untested categories and unavailable tools as coverage gaps, not passes.
