import { container, text, type Node } from 'takumi-js/helpers'
import { cardColors, cardFonts } from './card.theme'
import { getStrings } from '@/i18n/strings'
import type { Post } from '@/types/content.types'
import type { Language } from '@/types/language.types'
import { toLocalizedDate } from '@/utils/date.utils'
import { toPostLanguage } from '@/utils/post.utils'
import { toHeadline } from '@/utils/share.utils'

type CardParts = {
  label: string
  title: string
  detail: Node
  byline: string
  site: URL
}

const longTitle = 64
const chipHeight = 64
const guide = `3px dashed ${cardColors.guide}`

const createRow = (children: Node[], style: Record<string, string | number>): Node => {
  return container({
    style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', ...style },
    children,
  })
}

const createHandText = (value: string, size: number): Node => {
  return text(value, { fontFamily: cardFonts.hand, fontSize: size, color: cardColors.note })
}

const createCard = ({ label, title, detail, byline, site }: CardParts): Node => {
  const mark = text('PLOG', {
    fontFamily: cardFonts.title,
    fontSize: 67,
    fontWeight: 700,
    letterSpacing: '0.05em',
    lineHeight: 1,
    color: cardColors.crimson,
  })

  const heading = text(title, {
    fontFamily: cardFonts.title,
    fontSize: title.length > longTitle ? 66 : 78,
    fontWeight: 600,
    lineHeight: 1.08,
    lineClamp: 3,
    textWrap: 'balance',
    color: cardColors.crimson,
  })

  return container({
    style: {
      display: 'flex',
      flexDirection: 'column',
      width: '100%',
      height: '100%',
      padding: '48px 60px',
      backgroundColor: cardColors.paper,
    },
    children: [
      createRow([mark, createHandText(label, 34)], { paddingBottom: 29, borderBottom: guide }),
      container({
        style: {
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          flexGrow: 1,
          gap: 29,
        },
        children: [heading, detail],
      }),
      createRow([createHandText(byline, 36), createHandText(site.host, 36)], {
        paddingTop: 29,
        borderTop: guide,
      }),
    ],
  })
}

const createTagChip = (tag: string): Node => {
  return text(`#${tag}`, {
    fontFamily: cardFonts.hand,
    fontSize: 34,
    color: cardColors.blue,
    backgroundColor: cardColors.raised,
    border: `3px dashed ${cardColors.chip}`,
    borderRadius: 7,
    padding: '8px 22px',
  })
}

export const createHomeCard = (language: Language, site: URL): Node => {
  const strings = getStrings(language)

  return createCard({
    label: strings.header.subtitle,
    title: toHeadline(strings.home),
    detail: text(strings.home.description, {
      fontFamily: cardFonts.text,
      fontSize: 40,
      lineHeight: 1.4,
      lineClamp: 3,
      color: cardColors.body,
    }),
    byline: strings.share.byline,
    site,
  })
}

export const createPostCard = ({ id, data }: Post, site: URL): Node => {
  const language = toPostLanguage(id)

  return createCard({
    label: toLocalizedDate(data.date, language),
    title: data.title,
    detail: container({
      // Tags that don't fit on the first line wrap out of sight instead of being cut in half
      style: { display: 'flex', flexWrap: 'wrap', gap: 19, height: chipHeight, overflow: 'hidden' },
      children: data.tags.map(createTagChip),
    }),
    byline: getStrings(language).share.byline,
    site,
  })
}
