import { getCollection, render, type RenderResult } from 'astro:content'
import type { AdjacentPosts, Post, TagCount } from '@/types/content.types'
import type { Language } from '@/types/language.types'
import { languages } from '@/utils/locale.utils'
import { toPostLanguage, toTagCounts } from '@/utils/post.utils'

export const getAllPosts = async (): Promise<Post[]> => {
  const posts = await getCollection('posts')

  return posts.filter((post) => !post.data.draft)
}

export const getPosts = async (language: Language): Promise<Post[]> => {
  const posts = await getAllPosts()

  return posts.filter((post) => toPostLanguage(post.id) === language)
}

export const getDraftPosts = async (language: Language): Promise<Post[]> => {
  const posts = await getCollection('posts', (post) => {
    return post.data.draft && toPostLanguage(post.id) === language
  })

  return posts.toSorted((postA, postB) => {
    return postB.data.date.getTime() - postA.data.date.getTime()
  })
}

export const getHighlightedPosts = async (language: Language): Promise<Post[]> => {
  const posts = await getRecentPosts(language)
  const highlighted = posts.filter((post) => post.data.highlighted)

  return highlighted
}

export const getRecentPosts = async (language: Language): Promise<Post[]> => {
  const posts = await getPosts(language)
  const recents = posts.toSorted((postA, postB) => {
    return postB.data.date.getTime() - postA.data.date.getTime()
  })

  return recents
}

export const getTaggedPosts = async (language: Language, tag: string): Promise<Post[]> => {
  const posts = await getRecentPosts(language)

  return posts.filter(({ data }) => data.tags.includes(tag))
}

export const getTags = async (language: Language): Promise<TagCount[]> => {
  const tags = toTagCounts(await getPosts(language))

  for (const other of languages.filter((alternate) => alternate !== language)) {
    const otherTags = new Set(toTagCounts(await getPosts(other)).map(({ tag }) => tag))
    const missing = tags.filter(({ tag }) => !otherTags.has(tag))

    if (missing.length > 0) {
      const names = missing.map(({ tag }) => tag).join(', ')

      throw new Error(
        `Tags used in "${language}" posts but missing from "${other}" posts: ${names}`,
      )
    }
  }

  return tags
}

export const getAdjacentPosts = async (post: Post): Promise<AdjacentPosts> => {
  const posts = await getRecentPosts(toPostLanguage(post.id))
  const index = posts.findIndex(({ id }) => id === post.id)

  return {
    newer: index > 0 ? posts.at(index - 1) : undefined,
    older: posts.at(index + 1),
  }
}

export const getPostContent = async (post: Post): Promise<RenderResult> => {
  return await render(post)
}
