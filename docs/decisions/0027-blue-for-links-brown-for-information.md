# 0027. Blue is for links and brown is for information

- **Status:** Accepted
- **Date:** 2026-12-01

## Context

Blue marked two opposite things. Tags, chips and the back links were blue and could be clicked, while dates, year labels, handwritten notes, post-it statuses and footer headings were the same blue and did nothing. On a card, `Aug 14, 2026 · 3 min read · #networks #homelab` was one blue line in which only the tags were links. Crimson leaked the same way, and the header links (About, PT) were muted gray, quieter than a date. A reader could not tell what was clickable without trying it, and with so many handwritten blue notes nothing stood out as the next thing to read. A UI/UX review of the blog raised this as its main usability problem.

## Decision

- A new color role, `--color-note`, brown in light mode (`#7d5127`) and tan in dark mode (`#c9a877`), marks information that does nothing when clicked: dates, meta lines, year labels, handwritten notes, footer headings and the logo's "petri's log". Its contrast is at least 5.1:1 on the paper, the raised paper and the kraft band in light mode, and above 6:1 in dark mode.
- Blue is only for what you can click, and every blue link carries a dashed underline, an arrow or an outline besides the color. Tags, the back links and the header About link are underlined; the tag chips keep their dashed outline.
- Header links (About and the inactive language) use ink instead of muted gray, so navigation reads as stronger than information.
- Post-it statuses use the sticky ink without the wavy underline, which looked like a link. The joke status keeps its red pen.
- The hero stays as it was: the headline is crimson and its rotating word is blue. It is a decoration and the one accepted exception to the rule.

## Consequences

- The meaning of each color is the one `docs/design.md` states in standard 4, and the color table has a Note role.
- Static handwritten text is brown now, so a new note or label uses `--color-note`, and a new link uses `--color-blue` with an underline or an arrow.
- Bullets, list circles and the quote bar stay blue, because they are decoration without text and nothing in them looks clickable.
- The Giscus theme files copy colors from `tokens.css`, but comments use none of the brown, so they stay as they are.
