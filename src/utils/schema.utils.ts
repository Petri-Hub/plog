import type { Post } from '@/types/content.types'
import type { Language } from '@/types/language.types'
import type { StructuredData } from '@/types/share.types'
import { getLanguageDetails } from './locale.utils'
import { createImageUrlFromPostId, createUrlFromPostId, toPostLanguage } from './post.utils'
import { toAbsoluteUrl } from './share.utils'

const context = 'https://schema.org'

export const authorName = 'Fernando Petri'

export const createAuthorUrl = (language: Language, site: URL | undefined): string => {
  return toAbsoluteUrl(`/${language}/about/`, site)
}

const createAuthorSchema = (language: Language, site: URL | undefined): StructuredData => {
  return {
    '@type': 'Person',
    name: authorName,
    alternateName: 'Petri',
    url: createAuthorUrl(language, site),
    sameAs: [
      'https://github.com/Petri-Hub',
      'https://www.linkedin.com/in/fernando-petri',
      'https://petri.zip',
    ],
  }
}

export const createWebSiteSchema = (
  language: Language,
  description: string,
  site: URL | undefined,
): StructuredData => {
  return {
    '@context': context,
    '@type': 'WebSite',
    name: 'PLOG',
    alternateName: ["Petri's blog", "petri's log"],
    url: toAbsoluteUrl(`/${language}/`, site),
    description,
    inLanguage: getLanguageDetails(language).tag,
    author: createAuthorSchema(language, site),
  }
}

export const createProfilePageSchema = (
  language: Language,
  site: URL | undefined,
): StructuredData => {
  return {
    '@context': context,
    '@type': 'ProfilePage',
    url: createAuthorUrl(language, site),
    inLanguage: getLanguageDetails(language).tag,
    mainEntity: createAuthorSchema(language, site),
  }
}

export const createBlogPostingSchema = (
  { id, data }: Post,
  site: URL | undefined,
): StructuredData => {
  const language = toPostLanguage(id)
  const url = toAbsoluteUrl(createUrlFromPostId(id), site)

  return {
    '@context': context,
    '@type': 'BlogPosting',
    headline: data.title,
    description: data.description,
    image: toAbsoluteUrl(createImageUrlFromPostId(id), site),
    datePublished: data.date.toISOString().slice(0, 10),
    inLanguage: getLanguageDetails(language).tag,
    keywords: data.tags,
    url,
    mainEntityOfPage: url,
    author: createAuthorSchema(language, site),
  }
}
