import {
  DEFAULT_LANGUAGE,
  type SupportedLanguage,
  TEXT_LOCALES
} from '../../Constants/Language.constants'

export function getTextLocale(
  language: SupportedLanguage = DEFAULT_LANGUAGE
): string {
  return TEXT_LOCALES[language]
}
