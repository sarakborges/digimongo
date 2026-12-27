import { getTexts } from '@/Helpers/Language'

import { HeaderSearch } from '@/DesignSystem/HeaderSearch'

import type { DigimonCollectionSearchProps } from '@/Components/Main/Game/DigimonCollectionSearch/DigimonCollectionSearch.type'

export function DigimonCollectionSearch({
  value,
  onChange
}: DigimonCollectionSearchProps) {
  return (
    <HeaderSearch
      id="digimon-collection-search"
      label={getTexts('GAME_COLLECTION_SEARCH_LABEL')}
      placeholder={getTexts('GAME_COLLECTION_SEARCH_PLACEHOLDER')}
      value={value}
      clearLabel={getTexts('GAME_COLLECTION_CLEAR_SEARCH_LABEL')}
      onChange={onChange}
    />
  )
}
