import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { content, type Copy, type Lang } from './content'

interface I18nValue {
  lang: Lang
  setLang: (l: Lang) => void
  t: Copy
}

const I18nContext = createContext<I18nValue | null>(null)

const STORAGE_KEY = 'easylabs.lang'

function initialLang(): Lang {
  if (typeof window === 'undefined') return 'en'
  const stored = window.localStorage.getItem(STORAGE_KEY)
  return stored === 'fr' ? 'fr' : 'en' // EN par défaut
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    window.localStorage.setItem(STORAGE_KEY, lang)
  }, [lang])

  const value = useMemo<I18nValue>(
    () => ({ lang, setLang: setLangState, t: content[lang] }),
    [lang],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}
