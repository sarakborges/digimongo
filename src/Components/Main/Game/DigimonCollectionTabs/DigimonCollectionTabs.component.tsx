import { getTextLocale, getTexts } from '@/Helpers/Language'

import type { TabOption } from '@/Components/Main/Game/TabBar'
import { TabBar } from '@/Components/Main/Game/TabBar'
import type {
  CollectionTab,
  DigimonCollectionTabsProps
} from '@/Components/Main/Game/DigimonCollectionTabs/DigimonCollectionTabs.type'

export function DigimonCollectionTabs({
  activeTab,
  collectionCount,
  digitamaCount,
  onChange
}: DigimonCollectionTabsProps) {
  const tabs: TabOption<CollectionTab>[] = [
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
    <TabBar
      activeTab={activeTab}
      tabs={tabs}
      ariaLabel={getTexts('GAME_COLLECTION_SCREEN_LABEL')}
      onChange={onChange}
    />
  )
}
