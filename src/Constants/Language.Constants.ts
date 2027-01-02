export const SUPPORTED_LANGUAGES = ['en'] as const
export const DEFAULT_LANGUAGE = 'en' as const
export const TEXT_LOCALES = {
  en: 'en-US'
} as const

export type SupportedLanguage = (typeof SUPPORTED_LANGUAGES)[number]
