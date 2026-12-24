import { DigitalEncyclopediaEntry } from '../DigitalEncyclopediaEntry'
import { DigitalEncyclopediaGrid } from '../DigitalEncyclopediaGrid/DigitalEncyclopediaGrid.component'
import { GameScreenContentPanel } from '../GameScreenContentPanel'
import { GameScreenScrollArea } from '../GameScreenScrollArea'
import { GameSearchInput } from '../GameSearchInput'
import type { DigitalEncyclopediaListProps } from './DigitalEncyclopediaList.type'

import { getTexts } from '../../../../Helpers/Language'

import './DigitalEncyclopediaList.style.css'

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
        <GameSearchInput
          id="digital-encyclopedia-search"
          label={getTexts('GAME_ENCYCLOPEDIA_SEARCH_LABEL')}
          placeholder={getTexts('GAME_ENCYCLOPEDIA_SEARCH_PLACEHOLDER')}
          value={searchTerm}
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
