import type { DIGIMON_COLLECTION_TAB_VALUES } from '@/Constants/DigimonCollection.constants'

export type CollectionTab = (typeof DIGIMON_COLLECTION_TAB_VALUES)[number]

export type DigimonCollectionTabsProps = {
  activeTab: CollectionTab
  collectionCount: number
  digitamaCount: number
  onChange: (tab: CollectionTab) => void
}
