# 0026. PostHog events go through a Vercel proxy at `/relay`

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

The PostHog snippet loads its SDK from PostHog's domains and sends events there. Ad blockers match those domains, so a share of readers never reaches PostHog, and the blog loses their page views and events. The fixes PostHog documents are a reverse proxy, so the browser only talks to the blog's own domain, or a managed proxy of PostHog's. The site is static on Vercel (ADR 0007), which offers rewrites in `vercel.json` without any server of ours.

## Decision

- `vercel.json` rewrites three paths under `/relay` to PostHog's US hosts: `/relay/static/*` and `/relay/array/*` to `us-assets.i.posthog.com`, and everything else under `/relay/*` to `us.i.posthog.com`. The specific rewrites come first, because Vercel applies the first match.
- The path is `/relay`, not `/analytics`, `/tracking`, `/telemetry` or `/posthog`, the names PostHog warns that blockers catch.
- `PUBLIC_POSTHOG_HOST` is `/relay` on Vercel and `https://us.i.posthog.com` locally, because the rewrites exist only on Vercel. `posthog.init` also sets `ui_host` to `https://us.posthog.com`, so PostHog's toolbar links still point at the real app.
- The region stays US, as chosen for LGPD, so the rewrites and `ui_host` name US hosts only.

## Consequences

- Most blocked events come back, but not all: a blocker can still match the proxied request by its content.
- Every event and SDK file now counts as a Vercel Edge Request and as Fast Data Transfer. Events are small, and session recordings would be the heaviest traffic.
- A local `astro dev` can't use `/relay`, so it sends events straight to PostHog and the proxy is only tested on a deployment.
- Changing the region means editing the rewrites and `ui_host` together.
