export type ShareImage = {
  url: string
  alt: string
}

export type ShareArticle = {
  publishedAt: Date
  tags: string[]
  authorUrl: string
}

export type StructuredData = Record<string, unknown>
