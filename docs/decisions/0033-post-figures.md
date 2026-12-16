# 0033. Post figures

- **Status:** Accepted
- **Date:** 2026-12-15

## Context

The Lemon post has screenshots, diagrams and a video of very different sizes and backgrounds. Placed straight into the text, a dark Discord screenshot and a white diagram look pasted from different pages, a tall image pushes the text far down, and small text inside a screenshot can't be read at the column's width. Markdown only produces a bare `<img>`, and a post never imports ([0030](0030-mdx-posts.md)).

## Decision

- A post wraps an image or a video in `<PostFigure>`, the first component in `src/components/post/PostContent.astro`. It takes the Markdown image or a `<PostVideo>` ([0032](0032-post-videos.md)) as its content, so the alternative text stays in Markdown.
- The figure is a raised paper with a dashed border, filled with a brown hatch in the note color. `pattern` picks the hatch: `diagonal` (the default), `crosshatch`, `dashed`, `grid` or `dots`.
- The content is centered and limited to a 16:9 height of the column, so a tall screenshot shrinks instead of taking over the page.
- Clicking the figure, or pressing Enter or Space on it, opens a `<dialog>` with the same content at the size of the screen. A click anywhere in the dialog, or Escape, closes it.
- The `.md` version of a post drops the `<PostFigure>` tags and keeps the Markdown image inside.

## Consequences

- Every image in a post goes through `PostFigure`, so a change to its frame changes every figure at once.
- The dialog renders the content a second time. A video's second copy plays even while the dialog is closed.
- A figure has a `button` role and a tab stop even for a small image, because every figure can be zoomed.
