import { createCardResponse } from '@/og/card.renderer'
import { createHomeCard } from '@/og/card.template'
import type { APIRoute } from 'astro'

export const GET: APIRoute = async ({ site, url }) => {
  if (!site) {
    throw new Error('Cannot generate the home image. Site is not defined in Astro configuration.')
  }

  return await createCardResponse(createHomeCard('en-us', site), url)
}
