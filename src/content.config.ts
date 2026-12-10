import { defineCollection, reference } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

const posts = defineCollection({
  loader: glob({
    base: './src/contents/posts',
    pattern: '**/index.mdx',
  }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    tags: z.array(
      z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Tags are lowercase words joined by hyphens'),
    ),
    highlighted: z.boolean(),
    draft: z.boolean(),
    alternates: z.array(reference('posts')).min(2),
  }),
})

export const collections = {
  posts,
}
