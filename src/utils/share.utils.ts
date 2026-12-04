import type { Language } from '@/types/language.types'
import type { ShareImage } from '@/types/share.types'

export const createShareImage = (url: string, title: string, byline: string): ShareImage => {
  return { url, alt: `PLOG: ${title}, ${byline}` }
}

export const createHomeImageUrl = (language: Language): string => {
  return `/${language}/og.png`
}

export const toAbsoluteUrl = (path: string, site: URL | undefined): string => {
  if (!site) {
    throw new Error(`Cannot build the URL of "${path}": "site" is not set in astro.config.ts`)
  }

  return new URL(path, site).href
}
