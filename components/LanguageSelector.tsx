'use client'

import { useLanguage } from '@/contexts/LanguageContext'

export function LanguageSelector() {
  const { locale, setLocale } = useLanguage()

  return (
    <div className="flex items-center space-x-2 border border-gray-300 rounded-lg px-2 py-1">
      <button
        onClick={() => setLocale('es')}
        className={`px-2 py-1 rounded text-sm font-bold transition-colors ${
          locale === 'es'
            ? 'bg-blue-600 text-white'
            : 'text-gray-700 hover:bg-gray-100'
        }`}
      >
        ES
      </button>
      <span className="text-gray-400">|</span>
      <button
        onClick={() => setLocale('en')}
        className={`px-2 py-1 rounded text-sm font-bold transition-colors ${
          locale === 'en'
            ? 'bg-blue-600 text-white'
            : 'text-gray-700 hover:bg-gray-100'
        }`}
      >
        EN
      </button>
    </div>
  )
}

