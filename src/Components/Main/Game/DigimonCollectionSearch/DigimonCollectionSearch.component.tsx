import { GameSearchInput } from '../GameSearchInput'
import type { DigimonCollectionSearchProps } from './DigimonCollectionSearch.type'

import { getTexts } from '../../../../Helpers/Language'

import './DigimonCollectionSearch.style.css'

export function DigimonCollectionSearch({
  value,
  onChange
}: DigimonCollectionSearchProps) {
  return (
    <div className="digimon-collection-screen-search-field">
      <GameSearchInput
        id="digimon-collection-search"
        label={getTexts('GAME_COLLECTION_SEARCH_LABEL')}
        placeholder={getTexts('GAME_COLLECTION_SEARCH_PLACEHOLDER')}
        value={value}
        clearButtonLabel={getTexts('GAME_COLLECTION_CLEAR_SEARCH_LABEL')}
        onChange={onChange}
      />
    </div>
  )
}
