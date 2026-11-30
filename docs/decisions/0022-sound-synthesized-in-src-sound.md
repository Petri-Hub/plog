# 0022. Sounds are synthesized in the browser, from `src/sound/`

- **Status:** Proposed
- **Date:** 2026-11-30

## Context

The design (`docs/design.md`, section 10) gives the site three sounds: a click on links and buttons, a tap when hovering them, and a paper rustle when a desk paper moves. The prototype made all of them with the Web Audio API, and the paper mix was tuned by ear and approved. The click and the tap were later redone to follow the feel of the sounds on Warp's website, which plays two small audio files. Three things need deciding for the real site:

- **Files or synthesis.** Warp ships files, decodes them into buffers and shifts the pitch of the hover file along a pentatonic scale with `playbackRate`. Files would need recording or licensing, a network request each, decoding code, and still the Web Audio API for the pitch. The prototype's synthesis has no assets and a pitch that is one number.
- **Where the code lives.** `src/utils/` holds pure functions with no globals (`utils.md`), and an audio engine keeps an `AudioContext` and talks to the browser. No existing folder fits it.
- **When sound may start.** Browsers refuse to start audio before the reader's first click or key press.

## Decision

- Every sound is synthesized with the Web Audio API. There are no sound files. Oscillators make the tap and the click's body, and filtered noise makes the click's transient and every paper sound.
- The click and the tap were tuned against Warp's files, which were analysed for length, envelope and spectrum only. Their files and code are not used. The click is a bright 12ms burst centred near 8kHz with a faint release click 0.11s later, peaking at about 0.09 before the master gain. The tap is a 260Hz tone of about 40ms with a 425Hz partial, peaking near 0.15.
- The engine lives in `src/sound/sound.engine.ts`, a new folder and file kind (`<domain>.engine.ts`). It exports `handleUserGesture`, `playClick`, `playHover` and `playPaper`, and keeps the `AudioContext` private. `play` joins the function prefixes for functions that make a sound.
- `Sounds.astro`, rendered once by `BaseLayout`, holds a script and no markup. It listens on `document`: every primary `pointerdown`, anywhere on the page, and every keyboard-generated `click` (`detail === 0`) play the click, and `pointerover` plays the tap on interactive elements, for mouse pointers only. The tap's pitch follows the element's position among its siblings (the nearest `li`, when there is one), so a list plays a scale.
- `Desk.astro` calls `playPaper` after a nudge and five times, staggered, when the papers sweep. Both are skipped under reduced motion, and the sweep is skipped when the papers are hidden.
- The engine creates its `AudioContext` on the first `pointerdown` or `keydown` and resumes it if needed. Until then every `play` function does nothing. The master volume is fixed and there is no sound toggle, because the browser's tab mute is enough.
- Elements inside `[data-quiet]` stay silent on hover, which keeps post and About text from ticking. Clicks still sound everywhere.

## Consequences

- The site ships about 9 KB of unminified TypeScript for sound and no audio requests, so the Lighthouse scores are unaffected.
- Changing a sound means changing numbers, not swapping a file, and the result can only be judged by listening. The offline checks used here measure level and spectrum, not taste.
- A new folder and file kind are added to the architecture and nomenclature rules, as is the `play` prefix. This ADR stays Proposed until Petri accepts them.
- Keyboard users who press a key before any other gesture still unlock audio, but the very first keyboard click can land before the context is running and stay silent.
