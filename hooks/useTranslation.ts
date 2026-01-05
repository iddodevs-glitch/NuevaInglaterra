'use client'

import { useLanguage } from '@/contexts/LanguageContext'
import { translations, type Locale } from '@/lib/i18n/translations'

export function useTranslation() {
  const { locale } = useLanguage()
  
  const t = (key: string): string => {
    const keys = key.split('.')
    let value: any = translations[locale]
    
    for (const k of keys) {
      value = value?.[k]
    }
    
    return value || key
  }
  
  return { t, locale }
}

