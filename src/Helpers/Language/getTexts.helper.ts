import * as EnTexts from '../../GameData/Texts/En/Index'

import {
  DEFAULT_LANGUAGE,
  type SupportedLanguage
} from '../../Constants/Language.constants'
import type { TextKey } from './TextKey.type'

const translations = {
  en: { ...EnTexts }
}

export type { TextKey }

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
