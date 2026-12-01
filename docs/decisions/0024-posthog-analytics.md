# 0024. PostHog analytics, cookieless, from PostHog's own snippet

- **Status:** Accepted
- **Date:** 2026-11-30

## Context

Vercel Web Analytics (ADR 0007) counts visits, but the roadmap asks for analytics that show how the blog grows week over week, and ADR 0015 already planned PostHog for it. Three choices needed settling: the cloud region, whether to use cookies, and how to load the script.

## Decision

- **Load PostHog's own snippet,** the one its Astro guide gives, as an inline script in `src/components/shared/PostHog.astro`, rendered from `BaseLayout`'s `<head>`. PostHog documents this route for Astro, and the snippet loads the library from PostHog's CDN, so there is no new dependency and nothing added to the bundle. It is the second inline script after the theme script, and the rule against inline scripts names both.
- **Guard it against view transitions.** `<ClientRouter />` runs inline scripts again on every navigation, which PostHog's guide warns can overflow the stack. The script sets `window.__posthogInitialized` and skips itself after the first run, and `capture_pageview: 'history_change'` counts the pages the router opens.
- **Use no cookies and no stored profiles.** `cookieless_mode: 'always'` keeps anything out of cookies, `localStorage` and `sessionStorage`, and `person_profiles: 'never'` stops visitors from being identified. That is the same footing as Vercel Web Analytics, so the site needs no consent banner. Returning visitors can't be followed across days, so weekly growth is read from daily visits.
- **Turn cookieless tracking on in the PostHog project too.** The option in the script is only half of it. While **Settings > Project > Web analytics > Enable cookieless tracking** is off, PostHog discards every event the script sends.
- **Leave autocapture and session replay off.** The blog needs pageviews, not click recordings.
- **Tag bots instead of dropping them,** with `opt_out_useragent_filter: true`, as ADR 0015 planned.
- **Use the US cloud.** It is the closer region for readers in Brazil, and the features and free tier match the EU cloud. With no cookies and no stored identities there is little for data residency to protect.
- **Keep the token out of the repository.** `BaseLayout` reads `PUBLIC_POSTHOG_TOKEN`, set in Vercel, and passes it to the component, which hands it to the script through a `data-posthog-token` attribute. The token is public by design, and without it the component renders nothing, so local development, CI and Lighthouse send no events.

## Consequences

- Cookieless processing strips the IP address before PostHog enriches events, so there is no country or city and no world map, and PostHog's server-side bot detection has nothing to work with. It also strips the user agent from the stored event, so only the fields the browser parses itself, such as `$browser` and `$os`, can be relied on. If location or the raw user agent matter more than skipping storage, `persistence: 'memory'` is the alternative: still nothing in cookies or `localStorage`, but PostHog keeps the IP and user agent, and a reload counts as a new visitor.
- Visits show in two tools, Vercel Web Analytics and PostHog. They can disagree slightly, because each filters bots and ad blockers in its own way.
- Ad blockers that block PostHog's domain hide those visitors. If the gap matters, a rewrite in `vercel.json` can serve PostHog from this domain, and it can be added later without touching the component.
- Changing the region later means a new PostHog project, with no history carried over.
- The configuration names, `defaults` date included, come from PostHog's documentation read on the date above, so check them again when upgrading.
