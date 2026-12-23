import { GameTabs } from '../GameTabs'
import type { GameTabOption } from '../GameTabs'

import { getTextLocale, getTexts } from '../../../../Helpers/Language'

export const DIGIMON_COLLECTION_TAB_VALUES = ['digimons', 'digitamas'] as const

type CollectionTab = (typeof DIGIMON_COLLECTION_TAB_VALUES)[number]

type DigimonCollectionTabsProps = {
  activeTab: CollectionTab
  collectionCount: number
  digitamaCount: number
  onChange: (tab: CollectionTab) => void
}

export function DigimonCollectionTabs({
  activeTab,
  collectionCount,
  digitamaCount,
  onChange
}: DigimonCollectionTabsProps) {
  const tabs: GameTabOption<CollectionTab>[] = [
    {
      value: 'digimons',
      label: getTexts('GAME_COLLECTION_TITLE'),
      subtitle: getTexts('GAME_COLLECTION_CAPTURED_COUNT', {
        '{{COUNT}}': collectionCount.toLocaleString(getTextLocale())
      })
    },
    {
      value: 'digitamas',
      label: getTexts('GAME_COLLECTION_DIGITAMAS_TITLE'),
      subtitle: getTexts('GAME_COLLECTION_DIGITAMA_FOUND_COUNT', {
        '{{COUNT}}': digitamaCount.toLocaleString(getTextLocale())
      })
    }
  ]

  return (
    <GameTabs
      activeTab={activeTab}
      tabs={tabs}
      ariaLabel={getTexts('GAME_COLLECTION_SCREEN_LABEL')}
      onChange={onChange}
    />
  )
}
