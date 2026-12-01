# 0024. PostHog events go through `src/analytics/`

- **Status:** Proposed
- **Date:** 2026-12-01

## Context

PostHog's snippet puts `window.posthog` on every page, and five interactions report custom events through it: a chosen search result, a theme change, a TL;DR link, a copied code block and a footer link. Each call site wrote `window.posthog?.capture(...)` by hand, with the event name and its properties as untyped strings, and three of them also repeated the same data in a `logger.info` call. Two click listeners repeated the same lookup of a `data-*` attribute. Where the helper lives had to be decided:

- **`src/utils/`.** `utils.md` requires pure functions with no globals, and capturing an event reads `window`. The search island also runs utils at build time, where `window` doesn't exist.
- **Inline calls with a shared type.** The call sites stay as they are and only the event map moves to `src/types/`. A wrong event name fails type checking, but the call and the click lookup stay duplicated.
- **A new folder.** Like `src/sound/` (ADR 0022), the helper gets a folder for code that talks to the browser.

## Decision

- Browser-side analytics code lives in `src/analytics/`, a new folder with the file kind `<domain>.client.ts`.
- `analytics.client.ts` keeps the event map private and exports `captureEvent(name, properties)` and `getClickedValue(event, attribute)`. `captureEvent` only accepts the five known events with their own properties, so a wrong name or property fails `astro check`.
- `captureEvent` sends the event and a `logger.info` line named after it, so every event reaches PostHog Logs. Before, three of the five did.
- Components import the helper through `@/analytics/analytics.client`. The architecture rule lets Astro and Preact components import `src/analytics/`, and the component rules say so.
- `getClickedValue` returns the value of the closest `data-*` attribute under a click, so a listener reads the label that the markup carries.

## Consequences

- Adding an event means adding one line to the event map, and every call site is checked against it.
- A call site no longer shows the PostHog API, so a change to how events are sent is one edit.
- The helper silently does nothing while `window.posthog` is missing, which keeps pages working with the snippet blocked and means a missing token loses events without an error outside development.
- A new folder and file kind are added to the architecture and nomenclature rules. This ADR stays Proposed until Petri accepts them.
