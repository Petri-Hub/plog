# 0028. Typing in the search field makes a mechanical key sound

- **Status:** Accepted
- **Date:** 2026-12-02

## Context

ADR 0022 gives the site two sounds, a click and a paper rustle. Petri asked for a typing sound in the search dialog and compared five synthesized candidates by ear: a mechanical key, a deeper "thock", a laptop tap, a typewriter and a pencil scratch.

## Decision

- The mechanical key was chosen, because it matches the site's click.
- `sound.engine.ts` exports `playKey`. `Sounds.astro` calls it on `keydown` in any field marked `data-typing-sound`, for characters and deletions without Ctrl or ⌘, so the search island doesn't import the engine.
- It plays on `keydown` and not on `input`, to start as early as the browser allows.

## Consequences

- The sound follows the same rules as the others: synthesized, no toggle, and silent until the reader's first gesture.
- The browser and the audio system add their own output delay, measured at about 36ms in Firefox on Petri's machine, which the page cannot remove.
