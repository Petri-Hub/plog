# 0029. Share previews, with images drawn by Takumi in `src/og`

- **Status:** Accepted
- **Date:** 2026-12-04

## Context

A link to the blog pasted in Discord or WhatsApp showed little more than a title: no Open Graph tags, no Twitter card, no structured data and no canonical URL. Petri wanted an image for each home page and each post, showing the title, "by Petri", the date and the tags.

Astro has no built-in feature or official integration for this. Its fonts guide draws such an image in a static endpoint with Satori. Satori renders only the default weight of a variable font, and the files Astro downloads for Cormorant Garamond and Google Sans are variable, so titles would not get their weight without adding static font files. `astro-og-canvas` has a fixed layout with no room for tag chips or a date.

## Decision

- Images are static endpoints: `/<locale>/og.png` and `/<locale>/posts/<slug>.png`, drawn at build time with [Takumi](https://takumi.kane.tw/docs/) (`takumi-js`). It reads the site's own WOFF2 files, variable weights included, through `fontData` from `astro:assets`.
- `src/og/` is a new folder for the card layout, its colors and the render call, in files named `card.<kind>.ts`. The renderer can't read stylesheets, so `card.theme.ts` holds a copy of the light colors in `tokens.css`.
- Cards are always light. A post card has no description, because the apps already print it as text beside the image.
- `BaseLayout` writes the canonical URL, the Open Graph and Twitter tags and a crimson `theme-color`. Error pages get no canonical URL.
- JSON-LD describes the home pages as `WebSite`, posts as `BlogPosting` and the About pages as `ProfilePage`, with Fernando Petri as the author. It is written in an inline `<script type="application/ld+json">`, which is data and never runs.
- Page URLs end in a slash everywhere, as the sitemap already wrote them.

## Consequences

- Takumi's engine is a native binary, installed per platform. It runs only during the build and in the dev server, and ships nothing to readers.
- `experimental_getFontFileURL` is still marked experimental, so an Astro upgrade can change how the cards load their fonts.
- A change to a light color in `tokens.css` has to be copied to `card.theme.ts`.
- A long title is set smaller and cut after three lines, and tags that don't fit on one line are left out of the image.
- `theme-color` also tints the browser's toolbar in the browsers that use it.
- Preview deployments point their image tags at the production domain, so a real share can only be tried after a merge. Apps cache previews, sometimes for days.
