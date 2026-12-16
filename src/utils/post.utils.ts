import type { Post, TagCount } from '@/types/content.types'
import type { AlternateLanguageLinks, Language } from '@/types/language.types'
import { getLanguageDetails, languages, toLanguage } from './locale.utils'

export const toPostLanguage = (id: string): Language => {
  return toLanguage(id.split('/')[0])
}

export const toPostSlug = (id: string): string => {
  return id.split('/').slice(1).join('/')
}

const toPostPath = (id: string): string => {
  return `/${toPostLanguage(id)}/posts/${toPostSlug(id)}`
}

export const createUrlFromPostId = (id: string): string => {
  return `${toPostPath(id)}/`
}

export const createMarkdownUrlFromPostId = (id: string): string => {
  return `${toPostPath(id)}.md`
}

export const createImageUrlFromPostId = (id: string): string => {
  return `${toPostPath(id)}.png`
}

export const createTagUrl = (tag: string, language: Language): string => {
  return `/${language}/tags/${tag}/`
}

export const toAlternateMap = ({ id, data }: Post): AlternateLanguageLinks => {
  const getAlternateUrl = (language: Language): string => {
    const alternate = data.alternates.find((alternate) => {
      return toPostLanguage(alternate.id) === language
    })

    if (!alternate) {
      throw new Error(`Post "${id}" has no "${language}" alternate`)
    }

    return createUrlFromPostId(alternate.id)
  }

  return {
    'pt-br': getAlternateUrl('pt-br'),
    'en-us': getAlternateUrl('en-us'),
  }
}

export const toHashtags = (tags: string[]): string => {
  return tags.map((tag) => `#${tag}`).join(' ')
}

export const toTagCounts = (posts: Post[]): TagCount[] => {
  const counts = new Map<string, number>()

  for (const { data } of posts) {
    for (const tag of new Set(data.tags)) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1)
    }
  }

  return [...counts]
    .map(([tag, count]) => ({ tag, count }))
    .toSorted((tagA, tagB) => tagB.count - tagA.count || tagA.tag.localeCompare(tagB.tag))
}

export const toReadingMinutes = ({ id, body }: Post): number => {
  if (!body) {
    throw new Error(`Post "${id}" has no body`)
  }

  const words = body.split(/\s+/).filter((word) => word.length > 0).length

  return Math.max(1, Math.ceil(words / 200))
}

const toPlainMarkdown = (body: string): string => {
  return body
    .replaceAll(/<\/?(PostFigure|PostLinks)>/g, '')
    .replaceAll(
      /<PostRepo\s+repo="([^"]+)"\s+description="([^"]+)"\s*\/>/g,
      '[$1](https://github.com/$1): $2',
    )
    .replaceAll(/<PostVideo[^>]*label="([^"]*)"[^>]*\/>/g, '_$1_')
    .replaceAll(/\n{3,}/g, '\n\n')
    .trim()
}

export const toPostMarkdown = (post: Post, site: URL): string => {
  const { id, data, body } = post

  if (!body) {
    throw new Error(`Post "${id}" has no body`)
  }

  const alternates = toAlternateMap(post)
  const translations = languages
    .filter((language) => language !== toPostLanguage(id))
    .map((language) => {
      const url = new URL(`${alternates[language]}.md`, site).href

      return `- Translation (${getLanguageDetails(language).name}): ${url}`
    })

  const metadata = [
    `- Date: ${data.date.toISOString().slice(0, 10)}`,
    `- Page: ${new URL(createUrlFromPostId(id), site).href}`,
    ...translations,
  ]

  if (data.tags.length > 0) {
    metadata.push(`- Tags: ${data.tags.join(', ')}`)
  }

  return [
    `# ${data.title}`,
    `> ${data.description}`,
    metadata.join('\n'),
    toPlainMarkdown(body),
    '',
  ].join('\n\n')
}
