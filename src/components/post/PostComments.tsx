import Giscus from '@giscus/react'
import { useEffect, useState } from 'preact/hooks'
import styles from './PostComments.module.css'
import type { Language } from '@/types/language.types'

type Props = {
  term: string
  language: Language
  themes: Record<'light' | 'dark', string>
}

type Mode = keyof Props['themes']

const getMode = (): Mode => {
  const { theme } = document.documentElement.dataset

  if (theme === 'light' || theme === 'dark') {
    return theme
  }

  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export const PostComments = ({ term, language, themes }: Props) => {
  const [mode, setMode] = useState<Mode | null>(null)

  useEffect(() => {
    const handleThemeChange = (): void => setMode(getMode())
    const preference = matchMedia('(prefers-color-scheme: dark)')
    const observer = new MutationObserver(handleThemeChange)

    handleThemeChange()
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    preference.addEventListener('change', handleThemeChange)

    return () => {
      observer.disconnect()
      preference.removeEventListener('change', handleThemeChange)
    }
  }, [])

  return (
    <div className={styles.comments}>
      {mode && (
        <Giscus
          repo="Petri-Hub/plog"
          repoId="R_kgDOVzwEpQ"
          category="Comments"
          categoryId="DIC_kwDOVzwEpc4DMVsc"
          mapping="specific"
          term={term}
          strict="1"
          reactionsEnabled="1"
          emitMetadata="0"
          inputPosition="top"
          theme={themes[mode]}
          lang={language === 'pt-br' ? 'pt' : 'en'}
        />
      )}
    </div>
  )
}
