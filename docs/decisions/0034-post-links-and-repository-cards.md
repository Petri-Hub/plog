# 0034. Post links and repository cards

- **Status:** Accepted
- **Date:** 2026-12-15

## Context

The Lemon post refers to five public repositories and to a few outside pages, such as the Hermes plugin for Langfuse. Inline links got lost in long paragraphs, and a plain list of repositories at the end gave the reader no reason to open any of them. The About page already had small handwritten links under its sections, which readers recognize as "more on this".

## Decision

- A post adds small links under a paragraph or figure with `<PostLinks>`, wrapping a Markdown list of links. They render one under the other, in the handwritten blue style of the About page, from the same component, moved from `about/AboutLinks.astro` to `shared/HandLinks.astro`.
- A post points to a repository with `<PostRepo repo="owner/name" description="…" />`. It renders a low card as wide as the column, with the raised paper, the dashed border and the hatched shadow of the home cards: the GitHub mark, the repository name, the description and a handwritten "GitHub ↗".
- The call to action reads "GitHub", a name that needs no translation, so the card takes no interface text and stays a plain post component.
- Both send `external_link_followed` to PostHog through the footer's listener, like every external link on the site.
- The `.md` version of a post keeps the `PostLinks` list as Markdown and turns each `PostRepo` into `[owner/name](url): description`. `repo` has to come before `description` for that conversion to match.

## Consequences

- A card takes vertical space, so a post uses one only where the repository is the subject of the section, and small links everywhere else.
- `PostLinks` reads the links from its rendered content, so anything inside it that isn't a link is dropped.
- The description lives in the post, not in GitHub, so it doesn't change when the repository's description does.
