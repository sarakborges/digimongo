import {
  DEFAULT_LANGUAGE,
  type SupportedLanguage
} from '@/Constants/Language.Constants'

export function getTextLanguage(
  language: SupportedLanguage = DEFAULT_LANGUAGE
): SupportedLanguage {
  return language
}
