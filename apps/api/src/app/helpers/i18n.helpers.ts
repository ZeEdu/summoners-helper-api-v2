export type SupportedLanguages = 'pt' | 'en'

const SUPPORTED_LANGUAGES: Record<SupportedLanguages, SupportedLanguages> = {
  pt: 'pt',
  en: 'en',
} as const

function isSupportedLanguage(lang: string): lang is SupportedLanguages {
  return !!SUPPORTED_LANGUAGES[lang as SupportedLanguages]
}

function resolveLanguage(locale?: string): SupportedLanguages {
  if (locale && isSupportedLanguage(locale)) {
    return locale
  }

  return 'pt'
}

const I18nHelpers = {
  resolveLanguage,
}

export default I18nHelpers
