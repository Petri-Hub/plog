# 0030. Posts are MDX

- **Status:** Accepted
- **Date:** 2026-12-08

## Context

Petri wants small supporting components inside posts, such as a tooltip that explains a word. [0005](0005-markdown-only-posts.md) kept posts as plain Markdown until a post needed a demo.

Sätteri, the Markdown processor, can turn a directive such as `:term[word]{def="…"}` into HTML through a plugin, without MDX. It was set aside because demos would still need MDX later, which leaves two ways of writing a component. No post had been published, so changing the format cost no migration.

## Decision

- A post is a single `index.mdx` in `src/contents/posts/<locale>/<slug>/`. The collection loads no other extension.
- The slug is in English and identical in every locale, so translations share the same folder name.
- Every frontmatter field is required, and the schema gives none of them a default.
- `alternates` references every locale version of the post, itself included.
- A component is the only way to add something Markdown can't express. Sätteri directives aren't used, and the plugins in `src/markdown/` only change what standard Markdown already produces.
- A post never imports. Components are Astro components, listed once in the `components` prop of `<Content />`. The first one brings `src/components/post/PostContent.astro`, which holds that list for both locales.
- A component that needs state is an Astro component that renders a Preact island.

## Consequences

- MDX reads `<` and `{` in prose as code. `<5ms`, `List<String>`, `{a, b}`, `<https://…>` and `<!-- … -->` fail the build, so they go in backticks or are rewritten.
- An unknown component name fails the build. A component checks its own required props and throws, as the services do for missing data.
- `@astrojs/mdx` inherits the `markdown` settings, so the code theme, the transformer and the code figure plugin apply to posts unchanged.
- The `.md` version of a post ([0014](0014-llms-txt-and-post-markdown.md)) publishes the source, including MDX comments and component tags. Each component needs a plain-text form there before a post uses it.
