import { SearchField } from '../../../../DesignSystem/SearchField'

import { getTexts } from '../../../../Helpers/Language'

import './DigimonCollectionSearch.style.css'

type DigimonCollectionSearchProps = {
  value: string
  onChange: (value: string) => void
}

export function DigimonCollectionSearch({
  value,
  onChange
}: DigimonCollectionSearchProps) {
  return (
    <div className="digimon-collection-screen-search-field">
      <SearchField
        id="digimon-collection-search"
        label={getTexts('GAME_COLLECTION_SEARCH_LABEL')}
        value={value}
        placeholder={getTexts('GAME_COLLECTION_SEARCH_PLACEHOLDER')}
        onChange={onChange}
        onClear={() => onChange('')}
        clearLabel={getTexts('GAME_COLLECTION_CLEAR_SEARCH_LABEL')}
      />
    </div>
  )
}
