# 0025. Real-user speed is measured with Vercel Speed Insights

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

Lighthouse scores a page once, in a lab, on every pull request. It says nothing about how the blog loads for readers on their own devices and networks. Vercel hosts the site (ADR 0007) and already collects Web Analytics through the `webAnalytics` option of `@astrojs/vercel`. The adapter has no matching option for Speed Insights, so the choice was how to add it:

- **The `@vercel/speed-insights` package.** Vercel's quickstart for Astro installs it and renders its `<SpeedInsights />` component once in a layout.
- **Nothing.** The Lighthouse scores stay the only speed signal, and a slow page on a real connection goes unseen.

## Decision

- Add `@vercel/speed-insights` as a dependency and render `<SpeedInsights />` in the `<head>` of `BaseLayout`, next to the PostHog snippet, so every page in both locales reports.
- Turn Speed Insights on for the project in the Vercel dashboard. Without that, the script is served but no data is recorded.
- Keep Web Analytics on the adapter option as it is.

## Consequences

- One more dependency, and the component adds a small script to every page. The Lighthouse job in CI shows whether the 100 scores hold.
- Data appears in the Vercel dashboard once readers visit, and the full Core Web Vitals breakdowns need the paid Speed Insights Plus.
- The component is Vercel's, so its behavior with `<ClientRouter />` follows the package. Page-to-page navigation reporting was not verified in the documentation and is checked on the preview deployment.
