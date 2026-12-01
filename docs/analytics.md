# Analytics

This is the reference for what PostHog collects on PLOG and every setting that can change it. ADR 0007 covers Vercel Web Analytics and ADR 0024 records why PostHog is set up the way it is. The option names and defaults below come from PostHog's `PostHogConfig` reference, read on 2026-11-30, so check it again when upgrading.

## 1. Where each setting lives

PostHog works from three places, and a change in one can be undone by another.

| Place                                 | Holds                                                                                              | How to change it                                          |
| ------------------------------------- | -------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| `src/components/shared/PostHog.astro` | The `posthog.init` options: what the browser collects and how it identifies visitors               | Edit the options object, in a pull request                |
| PostHog project settings              | What the server keeps and enriches, such as cookieless processing, IP handling and transformations | The PostHog dashboard, no deploy                          |
| Vercel environment variables          | `PUBLIC_POSTHOG_TOKEN`, which switches PostHog on                                                  | Vercel, then a redeploy, because it is read at build time |

## 2. What is set today

| Option                      | Value                      | What it does                                                                            |
| --------------------------- | -------------------------- | --------------------------------------------------------------------------------------- |
| `api_host`                  | `https://us.i.posthog.com` | Sends events to the US cloud                                                            |
| `defaults`                  | `'2026-08-30'`             | Picks the SDK defaults that existed on that date, so an upgrade doesn't change behavior |
| `capture_pageview`          | `'history_change'`         | Counts every page the view-transition router opens, not only the first load             |
| `cookieless_mode`           | `'always'`                 | Stores nothing in cookies, `localStorage` or `sessionStorage`                           |
| `person_profiles`           | `'never'`                  | Never creates person profiles, and events carry `$process_person_profile: false`        |
| `autocapture`               | `false`                    | No automatic click and form events                                                      |
| `disable_session_recording` | `true`                     | No session replay                                                                       |
| `opt_out_useragent_filter`  | `true`                     | Tags bots with `$browser_type` instead of dropping them                                 |

**Cookieless mode has two halves,** and both must be on. The option above is the browser half. The server half is **Settings > Project > Web analytics > Enable cookieless tracking** in PostHog, which is off by default. While it is off, PostHog discards every event the site sends, and the events still show in Live events, so it looks as if they arrived.

## 3. What cookieless mode costs

In cookieless mode the browser sends the placeholder id `$posthog_cookieless`, and PostHog builds a visitor id on its server from a hash of the team, a daily salt, the IP address, the user agent and the host. PostHog's tutorial and settings pages describe these limits:

| Effect                               | Consequence for PLOG                                                                                            |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| The id changes every day             | A reader who comes back on another day counts as a new visitor, so weekly and monthly unique visitors read high |
| The IP is stripped before enrichment | No GeoIP: events have no country or city, and the world map in Web Analytics stays empty                        |
| Bot detection runs on the IP         | PostHog's server-side bot detection doesn't enrich events                                                       |
| Replay and surveys need storage      | Both are unavailable, which is no loss because replay is off                                                    |
| Two readers can share a hash         | Same IP and same browser version count as one visitor, for example behind one office network                    |

The user agent is sent by the browser as `$raw_user_agent`, with the parsed `$browser`, `$os` and `$device_type`. The project page above says cookieless processing strips the user agent from the stored event too, so check a stored event in PostHog before relying on `$raw_user_agent`. The parsed fields come from the browser and don't depend on it.

## 4. Settings you can change

Options marked "not stated" have no default on the reference page.

### Identity and storage

| Option                         | Default             | Meaning                                                                                                                                                      |
| ------------------------------ | ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `cookieless_mode`              | not stated          | `'always'` never stores anything. `'on_reject'` goes cookieless only if the reader rejects a cookie banner, which the site doesn't have                      |
| `persistence`                  | not stated          | Where the visitor id lives: `localStorage`, `cookie`, `memory`, `localStorage+cookie` or `sessionStorage`. `memory` keeps it only until the page is reloaded |
| `disable_persistence`          | not stated          | Stores nothing and deletes what exists                                                                                                                       |
| `person_profiles`              | `'identified_only'` | `'always'`, `'never'` or `'identified_only'`, which creates a profile only after `identify` or similar calls                                                 |
| `opt_out_capturing_by_default` | not stated          | Starts every reader opted out until `posthog.opt_in_capturing()` is called                                                                                   |
| `respect_dnt`                  | not stated          | Honors the Do Not Track header                                                                                                                               |
| `reuseAnonymousId`             | not stated          | When `true`, `identify()` doesn't merge the anonymous id                                                                                                     |

### Pageviews

| Option                                  | Default                                                | Meaning                                                                                              |
| --------------------------------------- | ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| `capture_pageview`                      | `'history_change'` with `defaults` 2025-05-24 or later | `true` counts the first load only, `false` counts none, `'history_change'` also counts route changes |
| `capture_pageleave`                     | not stated                                             | `true` for every page, or `'if_capture_pageview'`                                                    |
| `disable_scroll_properties`             | not stated                                             | Stops sending scroll depth with pageviews                                                            |
| `disable_capture_url_hashes`            | off, on with `defaults` 2026-06-25 or later            | Strips `#fragments` from captured URLs                                                               |
| `save_referrer`, `save_campaign_params` | not stated                                             | Keeps the referrer and `utm_*` parameters, which is how sources show in Web Analytics                |
| `custom_campaign_params`                | not stated                                             | Adds your own parameter names to the saved campaign list                                             |

### Autocapture and recordings

| Option                                                 | Default       | Meaning                                                              |
| ------------------------------------------------------ | ------------- | -------------------------------------------------------------------- |
| `autocapture`                                          | not stated    | Click, form and change events, off here                              |
| `capture_dead_clicks`, `rageclick`, `capture_heatmaps` | not stated    | Dead clicks, rage clicks and heatmaps                                |
| `disable_session_recording`                            | not stated    | Turns session replay off or on                                       |
| `capture_exceptions`                                   | not stated    | Sends unhandled errors, which would show script errors from the site |
| `capture_performance`                                  | remote config | Network timing and web vitals such as LCP                            |

### Bots and filtering

| Option                            | Default    | Meaning                                                                                  |
| --------------------------------- | ---------- | ---------------------------------------------------------------------------------------- |
| `opt_out_useragent_filter`        | not stated | `true` tags bots with `$browser_type` and keeps their events, `false` drops them         |
| `custom_blocked_useragents`       | not stated | Adds user agents to the list that is blocked                                             |
| `property_denylist`               | not stated | Properties that are never sent                                                           |
| `mask_personal_data_properties`   | not stated | Masks URL parameters such as `gclid` and `fbclid`                                        |
| `custom_personal_data_properties` | not stated | Adds parameter names to mask, such as `email`                                            |
| `before_send`                     | not stated | A function that can edit or drop each event, and the easiest way to look at what is sent |

### Loading and hosts

| Option                                | Default    | Meaning                                                                                                   |
| ------------------------------------- | ---------- | --------------------------------------------------------------------------------------------------------- |
| `api_host`                            | not stated | The PostHog host to send events to                                                                        |
| `ui_host`                             | not stated | The PostHog app address, needed when `api_host` is a proxy on this domain                                 |
| `rewriteRequestPath`                  | not stated | Rewrites request paths, for a reverse proxy                                                               |
| `asset_host`                          | not stated | Overrides the host for `/static/*` files only                                                             |
| `advanced_disable_flags`              | not stated | Skips the `/flags` request on load. The site uses no feature flags, so it saves one request per page load |
| `disable_surveys`                     | not stated | Turns surveys off                                                                                         |
| `disable_external_dependency_loading` | not stated | Blocks the extra scripts PostHog loads for replay and surveys                                             |
| `rate_limiting`                       | not stated | Client-side cap on events per second                                                                      |
| `disable_beacon`                      | not stated | Stops using `sendBeacon`, which can make `$pageleave` less reliable                                       |

### Debugging

| Option                           | Default    | Meaning                                                                                   |
| -------------------------------- | ---------- | ----------------------------------------------------------------------------------------- |
| `debug`                          | not stated | Verbose console logging. Adding `?__posthog_debug=true` to any page address does the same |
| `loaded`                         | not stated | A function called with the PostHog instance once it has loaded                            |
| `internal_or_test_user_hostname` | not stated | A hostname or pattern whose visits are marked as internal, such as `localhost`            |

## 5. Settings in the PostHog project

| Setting                    | Where                                              | Effect                                                                                             |
| -------------------------- | -------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| Enable cookieless tracking | Settings > Project > Web analytics                 | Required for `cookieless_mode`. Off means every event is discarded                                 |
| Discard client IP data     | Settings > Project > IP data capture configuration | Keeps IPs out of stored events. Has no effect in cookieless mode, where the IP is already stripped |
| GeoIP and bot detection    | Project transformations                            | Enrich events from the IP. Both stay empty in cookieless mode                                      |
| User Agent Populator       | Project transformations                            | Sets `$browser`, `$os` and `$device_type` from the user agent                                      |

## 6. Trying a change

- **Locally:** start the dev server with a project token, as the README's Analytics section says, and add `?__posthog_debug=true` to a page address to watch the events in the console.
- **Looking at an event:** in the browser console, `posthog.set_config({ before_send: (event) => { console.log(event); return event } })`, then change page.
- **In PostHog:** Activity > Live events lists events before ingestion, so also check Data management for ingestion warnings, which is where a discarded cookieless event shows up.
