import { Input } from '../../../../DesignSystem/Input'
import type { DigimonSpecies } from '../../../../Types'
import { DigitalEncyclopediaEntry } from '../DigitalEncyclopediaEntry'

import { getTexts } from '../../../../Helpers/Language'

import './DigitalEncyclopediaList.style.css'

type DigitalEncyclopediaListProps = {
  speciesList: DigimonSpecies[]
  searchTerm: string
  onSearchChange: (value: string) => void
  onSelectSpecies: (speciesId: string) => void
}

export function DigitalEncyclopediaList({
  speciesList,
  searchTerm,
  onSearchChange,
  onSelectSpecies
}: DigitalEncyclopediaListProps) {
  return (
    <>
      <div className="digital-encyclopedia-screen-search">
        <Input
          id="digital-encyclopedia-search"
          label={getTexts('GAME_ENCYCLOPEDIA_SEARCH_LABEL')}
          type="search"
          value={searchTerm}
          placeholder={getTexts('GAME_ENCYCLOPEDIA_SEARCH_PLACEHOLDER')}
          autoComplete="off"
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      {speciesList.length > 0 ? (
        <div className="digital-encyclopedia-screen-list">
          {speciesList.map((species) => (
            <DigitalEncyclopediaEntry
              key={species.id}
              species={species}
              onSelect={onSelectSpecies}
            />
          ))}
        </div>
      ) : (
        <div className="digital-encyclopedia-screen-empty">
          <h2>{getTexts('GAME_ENCYCLOPEDIA_NO_RESULTS_TITLE')}</h2>
          <p>{getTexts('GAME_ENCYCLOPEDIA_NO_RESULTS_DESCRIPTION')}</p>
        </div>
      )}
    </>
  )
}
