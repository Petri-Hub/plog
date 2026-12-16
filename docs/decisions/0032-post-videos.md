# 0032. Post videos

- **Status:** Accepted
- **Date:** 2026-12-15

## Context

The Lemon post wanted a short clip of a game being played. Markdown has no syntax for video, and a post never imports ([0030](0030-mdx-posts.md)), so a video can't be passed to a `<video>` tag the way an imported asset would be. A GIF of the same 14 seconds weighs 15 to 30 MB with poor colour, and an animated WebP 4 to 8 MB, against under 2 MB for an MP4.

## Decision

- A post shows a video with `<PostVideo src="<locale>/<slug>/media/<name>.mp4" label="…" />`, usually inside `<PostFigure>` for the frame and the zoom.
- The file is an MP4 in the post's `media/` folder, next to its images, and each locale keeps its own copy, as images do.
- `PostVideo` finds the file with `import.meta.glob` over `src/contents/posts/*/*/media/*.mp4`, so Vite bundles it with a hashed name, and throws when `src` matches no file.
- The video is muted, loops and has no sound track. It starts from the component's script, not the `autoplay` attribute, so a reader who prefers reduced motion gets a paused video with controls instead.
- `label` is the video's accessible name, and the `.md` version of the post prints it in italics in place of the tag.

## Consequences

- A clip is cut and compressed before it is added: a few seconds, no audio, H.264 at about 1280 pixels wide, with `+faststart`.
- Inside `PostFigure`, the zoom renders a second copy of the video, which also plays while the dialog is closed.
- Clicking a video that shows controls doesn't open the zoom, so its controls stay usable.
