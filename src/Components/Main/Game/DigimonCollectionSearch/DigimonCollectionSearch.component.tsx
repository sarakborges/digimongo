import { Button } from '@/DesignSystem/Button'
import { Input } from '@/DesignSystem/Input'
import type { DigimonCollectionSearchProps } from '@/Components/Main/Game/DigimonCollectionSearch/DigimonCollectionSearch.type'
import { FaMagnifyingGlass, FaXmark } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Game/DigimonCollectionSearch/DigimonCollectionSearch.style.css'

export function DigimonCollectionSearch({
  value,
  onChange
}: DigimonCollectionSearchProps) {
  return (
    <div className="digimon-collection-screen-search-field">
      <Input
        id="digimon-collection-search"
        label={getTexts('GAME_COLLECTION_SEARCH_LABEL')}
        icon={<FaMagnifyingGlass aria-hidden="true" />}
        type="search"
        value={value}
        placeholder={getTexts('GAME_COLLECTION_SEARCH_PLACEHOLDER')}
        onChange={(event) => onChange(event.target.value)}
        trailing={
          value ? (
            <Button
              type="button"
              size="control"
              variant="ghost"
              aria-label={getTexts('GAME_COLLECTION_CLEAR_SEARCH_LABEL')}
              title={getTexts('GAME_COLLECTION_CLEAR_SEARCH_LABEL')}
              onClick={() => onChange('')}
            >
              <FaXmark aria-hidden="true" />
            </Button>
          ) : undefined
        }
      />
    </div>
  )
}
