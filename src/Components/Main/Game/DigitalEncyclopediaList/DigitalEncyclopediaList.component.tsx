import { Input } from '../../../../DesignSystem/Input'
import type { DigimonSpecies } from '../../../../Types'
import { DigitalEncyclopediaEntry } from '../DigitalEncyclopediaEntry'
import { DigitalEncyclopediaGrid } from '../DigitalEncyclopediaGrid/DigitalEncyclopediaGrid.component'
import { GameScreenContentPanel } from '../GameScreenContentPanel'
import { GameScreenScrollArea } from '../GameScreenScrollArea'
import { FaMagnifyingGlass } from 'react-icons/fa6'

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
    <GameScreenContentPanel className="digital-encyclopedia-list-enter">
      <div className="digital-encyclopedia-screen-search">
        <Input
          id="digital-encyclopedia-search"
          label={getTexts('GAME_ENCYCLOPEDIA_SEARCH_LABEL')}
          icon={<FaMagnifyingGlass aria-hidden="true" />}
          type="search"
          value={searchTerm}
          placeholder={getTexts('GAME_ENCYCLOPEDIA_SEARCH_PLACEHOLDER')}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      {speciesList.length > 0 ? (
        viewFormat === 'table' ? (
          <DigitalEncyclopediaGrid
            speciesList={speciesList}
            onSelectSpecies={onSelectSpecies}
          />
        ) : (
          <GameScreenScrollArea
            className="digital-encyclopedia-screen-list"
            gutter="wide"
            role="list"
          >
            {speciesList.map((species) => (
              <DigitalEncyclopediaEntry
                key={species.id}
                species={species}
                onSelect={onSelectSpecies}
              />
            ))}
          </GameScreenScrollArea>
        )
      ) : (
        <div className="digital-encyclopedia-screen-empty">
          <h2>{getTexts('GAME_ENCYCLOPEDIA_NO_RESULTS_TITLE')}</h2>
          <p>{getTexts('GAME_ENCYCLOPEDIA_NO_RESULTS_DESCRIPTION')}</p>
        </div>
      )}
    </GameScreenContentPanel>
  )
}
