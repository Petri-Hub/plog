# 0022. Sounds are synthesized in the browser, from `src/sound/`

- **Status:** Accepted
- **Date:** 2026-11-30

## Context

The design (`docs/design.md`, section 10) gives the site two sounds: a click on every press, and a paper rustle when a desk paper moves. The prototype made both with the Web Audio API, and the paper mix was tuned by ear and approved. The click was later redone to follow the feel of the click on Warp's website, which plays small audio files. A soft tap on hover, also modelled on Warp's, was built and then removed at Petri's request. Three things need deciding for the real site:

- **Files or synthesis.** Warp ships files and decodes them into buffers. Files would need recording or licensing, a network request each and decoding code. The prototype's synthesis has no assets and nothing to fetch.
- **Where the code lives.** `src/utils/` holds pure functions with no globals (`utils.md`), and an audio engine keeps an `AudioContext` and talks to the browser. No existing folder fits it.
- **When sound may start.** Browsers refuse to start audio before the reader's first click or key press.

## Decision

- Every sound is synthesized with the Web Audio API. There are no sound files. An oscillator makes the click's body, and filtered noise makes the click's transient and every paper sound.
- The click was tuned against Warp's click, which was analysed for length, envelope and spectrum only. Their files and code are not used. The click is a bright 12ms burst centred near 8kHz with a faint release click 0.11s later, peaking at about 0.06 after the master gain.
- The engine lives in `src/sound/sound.engine.ts`, a new folder and file kind (`<domain>.engine.ts`). It exports `handleUserGesture`, `playClick` and `playPaper`, and keeps the `AudioContext` private. `play` joins the function prefixes for functions that make a sound.
- `Sounds.astro`, rendered once by `BaseLayout`, holds a script and no markup. It listens on `document`: every primary `pointerdown`, anywhere on the page, and every keyboard-generated `click` (`detail === 0`) play the click.
- `Desk.astro` calls `playPaper` after a nudge and five times, staggered, when the papers sweep. Both are skipped under reduced motion, and the sweep is skipped when the papers are hidden.
- The engine creates its `AudioContext` on the first `pointerdown` or `keydown` and resumes it if needed. Until then every `play` function does nothing. The master volume is fixed and there is no sound toggle, because the browser's tab mute is enough.
- Nothing sounds on hover except the desk papers, whose paper sound goes with the nudge.

## Consequences

- The site ships about 9 KB of unminified TypeScript for sound and no audio requests, so the Lighthouse scores are unaffected.
- Changing a sound means changing numbers, not swapping a file, and the result can only be judged by listening. The offline checks used here measure level and spectrum, not taste.
- A new folder and file kind are added to the architecture and nomenclature rules, as is the `play` prefix. This ADR stays Proposed until Petri accepts them.
- Keyboard users who press a key before any other gesture still unlock audio, but the very first keyboard click can land before the context is running and stay silent.
