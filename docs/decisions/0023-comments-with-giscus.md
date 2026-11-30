# 0023. Comments with Giscus, as a Preact island

- **Status:** Accepted
- **Date:** 2026-11-30

## Context

Posts need comments, and the site is static on Vercel with no server of its own (ADR 0007). Comments need somewhere to live, a way to sign in, and moderation. Three options were weighed:

- **Giscus.** Comments are GitHub Discussions in this repository, shown on the page in an iframe from `giscus.app`. Readers sign in with GitHub and moderation happens on GitHub. There is no database and no server of ours.
- **Comments rendered at build time from the GitHub API.** No iframe and a perfect match for the design, but readers could not comment on the page, new comments would wait for a rebuild, and the build would need a token.
- **A custom form with GitHub login.** It needs a server and a secret, which amounts to rewriting Giscus.

## Decision

- **Giscus,** in the Discussions category `Comments`, rendered by a Preact island, `PostComments`, with `@giscus/react`, which wraps the `giscus-widget` web component and runs under `preact/compat`. `PostLayout` renders it in its own section after "Keep reading", hydrated when the browser is idle (`client:idle`), so the comments are ready by the time the reader gets there.
- **One thread per post, shared by both languages.** The mapping is `specific` with the term `posts/<slug>`, so the Portuguese and English versions of a post show the same comments, written in either language. The widget's own interface follows the page language.
- **The look comes from two theme files,** `public/giscus/light.css` and `dark.css`, with the fonts they use beside them. Giscus loads them into its iframe, which is why they must be public and served with a CORS header, set in `vercel.json`. The island passes the theme that matches the site and changes it when the reader flips the switch, without reloading the iframe.
- **`giscus.json`** at the root of the repository sets the default order to newest first.
- **The ids Giscus asks for** (repository and category) are public identifiers, not secrets, and live in the island.

## Consequences

- Every post page loads the Giscus script and iframe shortly after it renders, even if the reader never scrolls down. On a post with no comments that cost the performance score about four points in a local Lighthouse run. CI only warns on performance, and accessibility, best practices and SEO were unaffected.
- The theme files hold colors copied from `tokens.css`, because the iframe cannot read the site's custom properties. When a token changes, both theme files must change with it. `styling.md` lists them as the one place besides `tokens.css` where raw colors are allowed.
- The theme restyles Giscus by its own class names and hides parts of it (the Markdown hint, the Write tab, the comment count), so a Giscus update could shift the look. The "Owner" badge is redrawn as "Author" in CSS, which also changes the badge of any other kind of contributor.
- The wobble and the site's sounds do not reach inside an iframe, and a click in the comments makes no click sound.
- Local previews show the unstyled widget, because the browser will not load a theme from `localhost` into the `giscus.app` frame. Setting `PUBLIC_GISCUS_THEME_ORIGIN` to a public HTTPS address that serves `public/` with an `Access-Control-Allow-Origin` header fixes that. A tunnel alone is not enough, because it does not add the header.
- The thread lookup is strict: Giscus finds a post's discussion by the hash of its title, so a post named `posts/dns` can never pick up the thread of `posts/dns-cache`. Discussions Giscus creates carry that hash on their own.
- A post's comments belong to its slug, which is the key Giscus uses to find its Discussion. Treat a slug as permanent: renaming one leaves the thread behind, and reusing one attaches an old thread to a new post. If a slug must change, the Discussion's title and the hash in its body have to change with it, and the Discussion's own link back to the post needs updating too.
- Any site can embed these discussions, because `giscus.json` does not restrict origins. Adding `origins` there would stop that, and would also stop Vercel previews and tunnels from showing comments.
- Comments are Discussions in a public repository, so anyone can read them on GitHub, and deleting one there removes it from the site.
