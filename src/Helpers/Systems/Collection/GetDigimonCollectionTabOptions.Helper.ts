import { getTextLocale, getTexts } from '@/Helpers/Language/Index'

import type { TabOption } from '@/Components/Molecules/TabBar/Index'

export function getDigimonCollectionTabOptions(
  collectionCount: number,
  digitamaCount: number
): TabOption<'digimons' | 'digitamas'>[] {
  const locale = getTextLocale()

  return [
    {
      value: 'digimons',
      label: getTexts('GAME_COLLECTION_TITLE'),
      subtitle: getTexts('GAME_COLLECTION_CAPTURED_COUNT', {
        '{{COUNT}}': collectionCount.toLocaleString(locale)
      })
    },
    {
      value: 'digitamas',
      label: getTexts('GAME_COLLECTION_DIGITAMAS_TITLE'),
      subtitle: getTexts('GAME_COLLECTION_DIGITAMA_FOUND_COUNT', {
        '{{COUNT}}': digitamaCount.toLocaleString(locale)
      })
    }
  ]
}
