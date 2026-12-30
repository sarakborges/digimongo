import {
  DEFAULT_LANGUAGE,
  type SupportedLanguage
} from '../../Constants/Language.constants'

export function getTextLanguage(
  language: SupportedLanguage = DEFAULT_LANGUAGE
): SupportedLanguage {
  return language
}
