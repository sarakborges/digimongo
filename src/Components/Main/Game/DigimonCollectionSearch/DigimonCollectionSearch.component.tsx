import { Button } from '../../../../DesignSystem/Button'
import { Input } from '../../../../DesignSystem/Input'
import { FaMagnifyingGlass, FaXmark } from 'react-icons/fa6'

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
      <span className="digimon-collection-screen-search-label">
        {getTexts('GAME_COLLECTION_SEARCH_LABEL')}
      </span>
      <div className="digimon-collection-screen-search">
        <FaMagnifyingGlass aria-hidden="true" />
        <Input
          id="digimon-collection-search"
          label={getTexts('GAME_COLLECTION_SEARCH_LABEL')}
          hideLabel
          type="search"
          className="digimon-collection-screen-search-input"
          value={value}
          placeholder={getTexts('GAME_COLLECTION_SEARCH_PLACEHOLDER')}
          autoComplete="off"
          onChange={(event) => onChange(event.target.value)}
        />
        {value && (
          <Button
            type="button"
            className="digimon-collection-screen-search-clear"
            aria-label={getTexts('GAME_COLLECTION_CLEAR_SEARCH_LABEL')}
            title={getTexts('GAME_COLLECTION_CLEAR_SEARCH_LABEL')}
            onClick={() => onChange('')}
          >
            <FaXmark aria-hidden="true" />
          </Button>
        )}
      </div>
    </div>
  )
}
