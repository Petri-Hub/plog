import type { CollectionEntry, RenderResult } from 'astro:content'

export type Post = CollectionEntry<'posts'>

export type PostBody = RenderResult['Content']

export type AdjacentPosts = {
  newer: Post | undefined
  older: Post | undefined
}

export type TagCount = {
  tag: string
  count: number
}
