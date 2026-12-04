import { getPosts } from '@/contents/services/post.service'
import { createCardResponse } from '@/og/card.renderer'
import { createPostCard } from '@/og/card.template'
import type { Post } from '@/types/content.types'
import { toPostSlug } from '@/utils/post.utils'
import type { APIRoute } from 'astro'

export async function getStaticPaths() {
  const posts = await getPosts('en-us')

  return posts.map((post) => ({
    params: { slug: toPostSlug(post.id) },
    props: { post },
  }))
}

type Props = {
  post: Post
}

export const GET: APIRoute<Props> = async ({ props, site, url }) => {
  if (!site) {
    throw new Error('Cannot generate the post image. Site is not defined in Astro configuration.')
  }

  return await createCardResponse(createPostCard(props.post, site), url)
}
