import { SearchField } from '../../../../DesignSystem/SearchField'
import type { DigimonSpecies } from '../../../../Types'
import { DigitalEncyclopediaEntry } from '../DigitalEncyclopediaEntry'
import { DigitalEncyclopediaGrid } from '../DigitalEncyclopediaGrid'

import { getTexts } from '../../../../Helpers/Language'

import './DigitalEncyclopediaList.style.css'

type DigitalEncyclopediaListProps = {
  speciesList: DigimonSpecies[]
  searchTerm: string
  viewFormat: 'table' | 'list'
  onSearchChange: (value: string) => void
  onSelectSpecies: (speciesId: string) => void
}

export function DigitalEncyclopediaList({
  speciesList,
  searchTerm,
  viewFormat,
  onSearchChange,
  onSelectSpecies
}: DigitalEncyclopediaListProps) {
  return (
    <>
      <div className="digital-encyclopedia-screen-search">
        <SearchField
          id="digital-encyclopedia-search"
          label={getTexts('GAME_ENCYCLOPEDIA_SEARCH_LABEL')}
          value={searchTerm}
          placeholder={getTexts('GAME_ENCYCLOPEDIA_SEARCH_PLACEHOLDER')}
          onChange={onSearchChange}
        />
      </div>

      {speciesList.length > 0 ? (
        viewFormat === 'table' ? (
          <DigitalEncyclopediaGrid
            speciesList={speciesList}
            onSelectSpecies={onSelectSpecies}
          />
        ) : (
          <div className="digital-encyclopedia-screen-list" role="list">
            {speciesList.map((species) => (
              <DigitalEncyclopediaEntry
                key={species.id}
                species={species}
                onSelect={onSelectSpecies}
              />
            ))}
          </div>
        )
      ) : (
        <div className="digital-encyclopedia-screen-empty">
          <h2>{getTexts('GAME_ENCYCLOPEDIA_NO_RESULTS_TITLE')}</h2>
          <p>{getTexts('GAME_ENCYCLOPEDIA_NO_RESULTS_DESCRIPTION')}</p>
        </div>
      )}
    </>
  )
}
