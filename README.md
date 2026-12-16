<h1 align="center">🖋️ plog</h1>

<br>

<h3 align="center">My technical blog, in Portuguese and English.<br>What I've been studying, jotted down as I learn it</h3>

<p align="center">
  <img alt="Astro" src="https://img.shields.io/badge/Astro-BC52EE?logo=astro&logoColor=white" /> <a href="https://github.com/Petri-Hub/plog/commits/production"><img alt="Last commit" src="https://img.shields.io/github/last-commit/Petri-Hub/plog/production" /></a> <img alt="Time spent" src="https://img.shields.io/endpoint?url=https%3A%2F%2Flab-wakapi.petri.zip%2Fapi%2Fcompat%2Fshields%2Fv1%2FPetri%2Fproject%3Aplog%2Finterval%3Aall_time&label=time%20spent&logo=wakatime&logoColor=white&color=blue&cacheSeconds=3600" />
</p>

<br>

## About

> **TL;DR:** my technical blog, where I explain what I'm studying in Portuguese and in English. Posts are MDX files, Astro turns them into static pages, and Vercel hosts them for free. The name is Petri plus blog, and it also reads as Petri's Log.

## Why it exists

The best way I know to learn something is to explain it. Before I can write a concept down for someone else, I have to understand it, so every post is a record of something I studied well enough to teach.

A GitHub profile full of projects says less than it used to, now that anyone can mass-produce projects they don't understand. Writing shows what I'm studying and what I think about it, and over time it builds a reputation. With so much of what's online being AI-generated, text a person actually wrote stands out.

Every post also exists in English, because I want people outside Brazil to be able to read it.

I built it with Astro on purpose. I was reaching for Next.js on every project, and a content-first site is exactly what Astro is made for, so this was a chance to break the habit.

## Philosophy

**Both languages, always.**  
Every post, page and button exists in Portuguese and in English. A screen that works in only one language isn't finished.

**Small enough to read.**  
This is a blog, not a complex system. I'd rather have less code than handle cases nobody hits, so anyone can open the repository and understand all of it.

**Types instead of comments.**  
Everything is TypeScript in strict mode, and the code explains itself through names and types. A comment shows up only when the code can't say something on its own.

**Readable by everyone, findable by search.**  
A blog people can't read or find has failed at its one job. The target is 100 for SEO and accessibility in Lighthouse, and a quality gate in CI holds every change to it.

**Writing a post is just writing.**  
Posts are Markdown in MDX files, so a post can use a component when words aren't enough. MDX is stricter than plain Markdown in a few places, and the [post rule](.claude/rules/components/content/post.md) lists them.

**Reviewed before it ships.**  
Nothing goes straight to production. Every change, whether code, a post or a small tweak, arrives as a pull request that I approve.

**New patterns start as a conversation.**  
Almost everything here already has a pattern. A new folder, a new kind of file or a new way of shaping data gets discussed before it lands.

## Writing a post

1. Pick a slug in English, in kebab-case. Both languages use the same one.
2. Create both versions:
   - `src/contents/posts/pt-br/<slug>/index.mdx`
   - `src/contents/posts/en-us/<slug>/index.mdx`
3. Fill in the frontmatter. Every field is required:

   ```yaml
   ---
   title: 'Computer networks, part I'
   description: 'How a packet finds its way from one host to another.'
   date: '2026-11-18'
   tags: ['networking', 'homelab']
   highlighted: false
   draft: false
   alternates:
     - 'en-us/computer-networks-part-i'
     - 'pt-br/computer-networks-part-i'
   ---
   ```

   Tags are lowercase. `alternates` lists every language version of the post, including the one you're editing.

4. Run `pnpm dev` and open both `/pt-br/posts/<slug>` and `/en-us/posts/<slug>`.

## Technologies

|                             &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;                              | Technology                                         | Used for                                                                                          |
| :-------------------------------------------------------------------------------------: | -------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
|      <img src="https://cdn.simpleicons.org/astro" width="20" height="20" alt="" />      | [Astro](https://docs.astro.build)                  | The framework and most components: content collections, i18n routing, static pages and the layout |
|     <img src="https://cdn.simpleicons.org/preact" width="20" height="20" alt="" />      | [Preact](https://preactjs.com)                     | The interactive pieces, such as search, with React libraries through `preact/compat`              |
|   <img src="https://cdn.simpleicons.org/typescript" width="20" height="20" alt="" />    | [TypeScript](https://www.typescriptlang.org/docs/) | All of the code, in strict mode                                                                   |
| <img src="https://cdn.simpleicons.org/markdown/9198A1" width="20" height="20" alt="" /> | [MDX](https://mdxjs.com)                           | The posts                                                                                         |
|  <img src="https://cdn.simpleicons.org/vercel/9198A1" width="20" height="20" alt="" />  | [Vercel](https://vercel.com/docs)                  | Hosting and Web Analytics, through the `@astrojs/vercel` adapter                                  |
|       <img src="https://takumi.kane.tw/logo.svg" width="20" height="20" alt="" />       | [Takumi](https://takumi.kane.tw/docs/)             | The share images, drawn at build time                                                             |
|      <img src="https://cdn.simpleicons.org/pnpm" width="20" height="20" alt="" />       | [pnpm](https://pnpm.io)                            | Dependencies and scripts                                                                          |
|    <img src="https://cdn.simpleicons.org/prettier" width="20" height="20" alt="" />     | [Prettier](https://prettier.io/docs/)              | Formatting                                                                                        |
|                                           🐶                                            | [Husky](https://typicode.github.io/husky/)         | The Git hook that runs Prettier before every commit                                               |

## What's inside

```sh
├── .github              # the quality gate, the code owners and the author assignment
├── .husky               # the pre-commit hook that formats staged files
├── docs
│   ├── design.md        # the visual design: concept, standards, components and rejected ideas
│   ├── decisions        # why the project is built the way it is, one decision per file
│   └── wireframes       # the first sketches of the home and post pages
├── public               # files served as they are: the favicon and robots.txt
├── src
│   ├── assets
│   │   └── fonts        # font files served from the site, such as Excalifont
│   ├── components       # Astro and Preact components, grouped by feature
│   ├── contents
│   │   ├── posts        # one folder per post and language: <locale>/<slug>/index.mdx
│   │   └── services     # the only code that queries the content collections
│   ├── i18n             # the interface text, one dictionary per language
│   ├── layouts          # the page shells that pages render into
│   ├── markdown         # build-time Markdown code: the code theme and plugins
│   ├── og               # build-time code that draws the share images
│   ├── pages            # the routes, under /pt-br and /en-us
│   ├── styles           # the global CSS: tokens, base styles and post text
│   ├── types            # types shared across the code
│   ├── utils            # small helpers
│   └── content.config.ts  # the schemas posts are validated against
├── astro.config.ts      # Astro, i18n, the sitemap, fonts and the Vercel adapter
├── lighthouserc.json    # the pages Lighthouse audits and the scores they need
└── AGENTS.md            # the conventions for working in this repository
```

## Development

### Requirements

- [Node.js](https://nodejs.org) 22.23.4 or newer
- [pnpm](https://pnpm.io/installation)

### Setup

```bash
# Install the dependencies and the Git hook.
pnpm install

# Start the dev server at http://localhost:4321, which redirects to /pt-br/.
pnpm dev
```

### Comments

The comment widget needs its theme files from a public address, so a local page shows it unstyled. To preview the real look, serve `public/` over HTTPS and start the dev server with `PUBLIC_GISCUS_THEME_ORIGIN` set to that address. The server must also send an `Access-Control-Allow-Origin: *` header, which `vercel.json` does in production but a tunnel does not add by itself. For example, run a small static server that adds the header and put a Cloudflare quick tunnel in front of it.

### Commands

| Command        | Description                                |
| -------------- | ------------------------------------------ |
| `pnpm dev`     | Start the dev server                       |
| `pnpm build`   | Type-check, then build the site for Vercel |
| `pnpm preview` | Serve the last build locally               |
| `pnpm format`  | Format the repository with Prettier        |

## Roadmap

### Done

- ✅ Astro with Preact, strict TypeScript and the Vercel adapter
- ✅ Posts as a content collection, with every frontmatter field required
- ✅ Routes under `/pt-br` and `/en-us`, with `/` redirecting to Portuguese
- ✅ `hreflang` alternates between every post and its translation
- ✅ A sitemap covering both languages, with Portuguese as `x-default`, and a `robots.txt`
- ✅ Search across both languages with <kbd>Ctrl</kbd>/<kbd>⌘</kbd> + <kbd>K</kbd>
- ✅ Fonts loaded through Astro's fonts API
- ✅ Vercel Web Analytics
- ✅ Prettier on every staged file before each commit, through Husky
- ✅ Type checking with `astro check` on every build
- ✅ Rules that teach coding agents the architecture and its conventions
- ✅ A quality gate in CI that holds SEO, accessibility and best practices at 100
- ✅ Every piece of interface text in both languages
- ✅ 100 in every Lighthouse category
- ✅ An RSS feed in each language, announced in every page's head
- ✅ An `llms.txt` index and a plain Markdown file for every post
- ✅ Fallback pages: a 404 in each language and a 500 page, with their styling arriving with the visual design
- ✅ Rules for coding agents on components and styles, ahead of the visual design
- ✅ Light and dark modes for reading at night, following the system until the reader picks one
- ✅ The search as an accessible dialog in the header of every page, with ranked and highlighted matches
- ✅ Sounds synthesized in the browser: paper, click and typing
- ✅ The visual design: a notebook sheet on a drafting desk, with loose papers and sticky notes
- ✅ View transitions between pages, with the desk sweeping away for reading
- ✅ Code blocks in the site's colors, with a file label and a copy button
- ✅ A contents card and a TL;DR note on the desk of every post
- ✅ An About page and a full-screen menu on small screens
- ✅ Sample posts in both languages to build the blog against, cleared before launch
- ✅ A dark mode in Espresso brown
- ✅ Comments with Giscus, one thread per post for both languages
- ✅ Tag pages in both languages, with the tag chips on the home page
- ✅ Analytics that show how the blog grows week over week
- ✅ A casual rewrite of the site's copy and the About page, in both languages
- ✅ Share previews: an image for each home page and post, Open Graph and Twitter tags, JSON-LD and canonical URLs
- ✅ Post figures with zoom, muted video clips, link lists and repository cards
- ✅ The first post, about Lemon, in both languages

## References

- [Astro documentation](https://docs.astro.build): the framework, and the first place to check, since Astro 7 is recent
- [Content collections](https://docs.astro.build/en/guides/content-collections/): how posts are defined and validated
- [Internationalization](https://docs.astro.build/en/guides/internationalization/): the routing behind `/pt-br` and `/en-us`
- [Preact integration](https://docs.astro.build/en/guides/integrations-guide/preact/): Preact components inside Astro, and React libraries through `preact/compat`
- [Sitemap integration](https://docs.astro.build/en/guides/integrations-guide/sitemap/): the sitemap in both languages
- [Vercel adapter](https://docs.astro.build/en/guides/integrations-guide/vercel/): deployment and Web Analytics
- [Fonts](https://docs.astro.build/en/guides/fonts/): how the fonts are loaded
- [Conventional Commits](https://www.conventionalcommits.org): the commit message format
- [Wakapi](https://wakapi.dev): time tracking for this project and the badge above
