import { Input } from '../../../../DesignSystem/Input'
import type { DigimonSpecies } from '../../../../Types'
import { DigitalEncyclopediaEntry } from '../DigitalEncyclopediaEntry'
import { FaBookOpen } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './DigitalEncyclopediaList.style.css'

type DigitalEncyclopediaListProps = {
  speciesList: DigimonSpecies[]
  speciesCount: number
  searchTerm: string
  onSearchChange: (value: string) => void
  onSelectSpecies: (speciesId: string) => void
}

export function DigitalEncyclopediaList({
  speciesList,
  speciesCount,
  searchTerm,
  onSearchChange,
  onSelectSpecies
}: DigitalEncyclopediaListProps) {
  return (
    <>
      <header className="digital-encyclopedia-screen-header">
        <div className="digital-encyclopedia-screen-heading">
          <FaBookOpen aria-hidden="true" />
          <div>
            <h1>{getTexts('GAME_ENCYCLOPEDIA_TITLE')}</h1>
            <p>{getTexts('GAME_ENCYCLOPEDIA_DESCRIPTION')}</p>
          </div>
        </div>
        <span className="digital-encyclopedia-screen-count">
          {getTexts('GAME_ENCYCLOPEDIA_SPECIES_COUNT', {
            '{{COUNT}}': String(speciesCount)
          })}
        </span>
      </header>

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
          {speciesList.map((species, index) => (
            <DigitalEncyclopediaEntry
              key={species.id}
              species={species}
              index={index}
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
