import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Language = 'en' | 'da' | 'ps'

interface Translation {
  [key: string]: string | Translation
}

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
  dir: 'ltr' | 'rtl'
  isLoading: boolean
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

// Translation cache to avoid repeated imports
const translationCache: Record<Language, Translation | null> = {
  en: null,
  da: null,
  ps: null,
}

// Language direction mapping
const languageDirection: Record<Language, 'ltr' | 'rtl'> = {
  en: 'ltr',
  da: 'rtl',
  ps: 'rtl',
}

// Dynamic import function for translation files
const loadTranslation = async (lang: Language): Promise<Translation> => {
  // Return cached translation if available
  if (translationCache[lang]) {
    return translationCache[lang]!
  }

  // Dynamic import based on language
  let translation: Translation
  switch (lang) {
    case 'en':
      translation = (await import('../locales/en.json')).default
      break
    case 'da':
      translation = (await import('../locales/da.json')).default
      break
    case 'ps':
      translation = (await import('../locales/ps.json')).default
      break
    default:
      translation = (await import('../locales/en.json')).default
  }

  // Cache the loaded translation
  translationCache[lang] = translation
  return translation
}

// Get nested value from translation object using dot notation
const getNestedValue = (obj: Translation, path: string): string => {
  const keys = path.split('.')
  let current: any = obj
  
  for (const key of keys) {
    if (current && typeof current === 'object' && key in current) {
      current = current[key]
    } else {
      return path // Return key if translation not found
    }
  }
  
  return typeof current === 'string' ? current : path
}

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    // Get saved language from localStorage, fallback to 'en'
    const savedLang = localStorage.getItem('language') as Language | null
    if (savedLang && ['en', 'da', 'ps'].includes(savedLang)) {
      return savedLang
    }
    return 'en'
  })
  
  const [translations, setTranslations] = useState<Translation | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  // Load translations when language changes
  useEffect(() => {
    const loadTranslations = async () => {
      setIsLoading(true)
      try {
        const loaded = await loadTranslation(language)
        setTranslations(loaded)
      } catch (error) {
        console.error('Failed to load translations:', error)
        // Fallback to English if loading fails
        if (language !== 'en') {
          const fallback = await loadTranslation('en')
          setTranslations(fallback)
        }
      } finally {
        setIsLoading(false)
      }
    }

    loadTranslations()
  }, [language])

  // Update document direction and localStorage when language changes
  useEffect(() => {
    const dir = languageDirection[language]
    document.documentElement.dir = dir
    document.documentElement.lang = language
    localStorage.setItem('language', language)
  }, [language])

  // Set language function
  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
  }

  // Translation function
  const t = (key: string): string => {
    if (!translations) return key
    return getNestedValue(translations, key)
  }

  const value: LanguageContextType = {
    language,
    setLanguage,
    t,
    dir: languageDirection[language],
    isLoading,
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useTranslation = () => {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useTranslation must be used within a LanguageProvider')
  }
  return context
}
