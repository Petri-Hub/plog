import { experimental_getFontFileURL, fontData } from 'astro:assets'
import { render } from 'takumi-js'
import type { Node } from 'takumi-js/helpers'
import { cardFonts } from './card.theme'

type CardFont = (typeof cardFonts)[keyof typeof cardFonts]

const getFontFiles = async (name: CardFont, requestUrl: URL) => {
  const uprightFiles = fontData[name].filter(({ style }) => style === 'normal')
  const urls = new Set(uprightFiles.flatMap(({ src }) => src.map(({ url }) => url)))

  if (urls.size === 0) {
    throw new Error(`Font "${name}" has no file for the share images`)
  }

  return await Promise.all(
    [...urls].map(async (url) => {
      const response = await fetch(experimental_getFontFileURL(url, requestUrl))

      if (!response.ok) {
        throw new Error(`Font "${name}" could not be loaded from "${url}"`)
      }

      // No weight: a variable file then serves every weight the card asks for
      return { name, data: await response.arrayBuffer() }
    }),
  )
}

export const createCardResponse = async (card: Node, requestUrl: URL): Promise<Response> => {
  const families = Object.values(cardFonts).map((name) => getFontFiles(name, requestUrl))
  const fonts = (await Promise.all(families)).flat()
  const image = await render(card, {
    width: 1200,
    height: 630,
    format: 'png',
    fonts,
  })

  return new Response(new Uint8Array(image), { headers: { 'Content-Type': 'image/png' } })
}
