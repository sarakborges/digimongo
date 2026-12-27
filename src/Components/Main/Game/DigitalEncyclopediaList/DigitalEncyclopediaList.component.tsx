import { Input } from '@/DesignSystem/Input'
import { DigimonList } from '@/Components/Main/Game/DigimonList'
import { DigitalEncyclopediaGrid } from '@/Components/Main/Game/DigitalEncyclopediaGrid/DigitalEncyclopediaGrid.component'
import { GameScreenContentPanel } from '@/Components/Main/Game/GameScreenContentPanel'
import { GameScreenScrollArea } from '@/Components/Main/Game/GameScreenScrollArea'
import type { DigitalEncyclopediaListProps } from '@/Components/Main/Game/DigitalEncyclopediaList/DigitalEncyclopediaList.type'
import { FaMagnifyingGlass } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Game/DigitalEncyclopediaList/DigitalEncyclopediaList.style.css'

export function DigitalEncyclopediaList({
  speciesList,
  searchTerm,
  viewFormat,
  onSearchChange,
  onSelectSpecies
}: DigitalEncyclopediaListProps) {
  const items = speciesList.map((species) => ({
    key: species.id,
    value: species.id,
    image: species.image,
    name: species.name,
    description: species.stage,
    ariaLabel: species.name
  }))

  return (
    <GameScreenContentPanel enterAnimation="slide-in-from-left">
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
          <GameScreenScrollArea>
            <DigimonList items={items} onSelect={onSelectSpecies} />
          </GameScreenScrollArea>
        )
      ) : (
        <div className="digital-encyclopedia-screen-empty">
          <h2 data-slot="title">
            {getTexts('GAME_ENCYCLOPEDIA_NO_RESULTS_TITLE')}
          </h2>
          <p data-slot="description">
            {getTexts('GAME_ENCYCLOPEDIA_NO_RESULTS_DESCRIPTION')}
          </p>
        </div>
      )}
    </GameScreenContentPanel>
  )
}
