import type { ShikiConfig } from 'astro'

type ShikiTheme = NonNullable<ShikiConfig['theme']>

export const codeTheme: ShikiTheme = {
  name: 'plog',
  colors: {
    'editor.foreground': 'var(--color-ink)',
    'editor.background': 'var(--color-raised)',
  },
  tokenColors: [
    {
      scope: ['comment', 'punctuation.definition.comment'],
      settings: { foreground: 'var(--color-muted)', fontStyle: 'italic' },
    },
    {
      scope: ['keyword', 'storage', 'entity.name.tag', 'constant'],
      settings: { foreground: 'var(--color-code-keyword)' },
    },
    {
      scope: [
        'entity.name.function',
        'entity.name.type',
        'support.function',
        'support.type',
        'entity.other.attribute-name',
      ],
      settings: { foreground: 'var(--color-code-function)' },
    },
    {
      scope: ['string'],
      settings: { foreground: 'var(--color-code-string)' },
    },
  ],
}
