# 0031. Only production deployments send analytics

- **Status:** Accepted
- **Date:** 2026-12-10

## Context

[0026](0026-posthog-behind-a-vercel-proxy.md) had local runs send events straight to PostHog, using the same project token as production. In the first month, more than half of the plog project's visitors and pageviews came from `localhost` and `127.0.0.1`: the dev server, local builds served for Lighthouse, and agent browser previews. They counted as readers in Web and Product analytics.

These were the options:

- **A separate PostHog project for development.** Local events still work, but there is one more project and token to keep.
- **Turning capture off in code** for any host other than the production domain. No environment changes, but the snippet would depend on the domain.
- **No token outside production.** The snippet starts only where the token is set.

## Decision

- `PUBLIC_POSTHOG_PROJECT_TOKEN` and `PUBLIC_POSTHOG_HOST` are set only in Vercel's Production environment. Preview deployments and local runs have no token.
- Without a token, `posthog.astro` skips `posthog.init` without an error, in dev too. A token without a host still throws in dev, because that is a broken setup and not a choice.
- `.env.example` leaves the token empty, so a fresh checkout sends nothing.

## Consequences

- Every event in the plog project comes from `blog.petri.zip`. Events that ran locally before this change are still in the history.
- A `.env` created before this change can still hold the production token. Remove it, or leave `PUBLIC_POSTHOG_PROJECT_TOKEN` empty, or local runs keep sending events to production.
- `captureEvent` does nothing locally, because `window.posthog` is undefined. To test events, put the production token in your local `.env` for that session and remove it afterwards, or watch the network requests on a production deployment.
- Adding the PostHog variables to Vercel's Preview environment would bring preview traffic back into production analytics.
