import * as EnTexts from '../../GameData/Texts/En'

import {
  DEFAULT_LANGUAGE,
  TEXT_LOCALES,
  type SupportedLanguage
} from '../../Constants/Language.constants'

const translations = {
  en: { ...EnTexts }
}

export type TextKey = keyof typeof EnTexts

export function getTexts(
  key: TextKey,
  replace?: Record<string, string>,
  language: SupportedLanguage = DEFAULT_LANGUAGE
): string {
  const value = translations[language][key]

  if (!value) {
    console.warn('Text not found!', key)
    return ''
  }

  if (!replace) {
    return value
  }

  return Object.keys(replace).reduce(
    (text, replaceKey) => text.replaceAll(replaceKey, replace[replaceKey]),
    value
  )
}

export function getTextLocale(
  language: SupportedLanguage = DEFAULT_LANGUAGE
): string {
  return TEXT_LOCALES[language]
}

export function getTextLanguage(
  language: SupportedLanguage = DEFAULT_LANGUAGE
): string {
  return language
}
