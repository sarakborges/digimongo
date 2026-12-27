import { getTextLocale, getTexts } from '@/Helpers/Language'
import { getDigitalEncyclopediaSortGroupLabel } from '@/Helpers/Systems/Encyclopedia'

import { HeaderSearch } from '@/DesignSystem/HeaderSearch'

import { DigimonList } from '@/Components/Main/Game/DigimonList'
import { DigitalEncyclopediaGrid } from '@/Components/Main/Game/DigitalEncyclopediaGrid/DigitalEncyclopediaGrid.component'
import '@/Components/Main/Game/DigitalEncyclopediaList/DigitalEncyclopediaList.style.css'
import type { DigitalEncyclopediaListProps } from '@/Components/Main/Game/DigitalEncyclopediaList/DigitalEncyclopediaList.type'
import { GameScreenContentPanel } from '@/Components/Main/Game/GameScreenContentPanel'
import { GameScreenScrollArea } from '@/Components/Main/Game/GameScreenScrollArea'

export function DigitalEncyclopediaList({
  speciesList,
  sortMethod,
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
    ariaLabel: species.name,
    group: getDigitalEncyclopediaSortGroupLabel(
      species,
      sortMethod,
      getTextLocale()
    )
  }))

  return (
    <GameScreenContentPanel enterAnimation="slide-in-from-left">
      <HeaderSearch
        id="digital-encyclopedia-search"
        label={getTexts('GAME_ENCYCLOPEDIA_SEARCH_LABEL')}
        placeholder={getTexts('GAME_ENCYCLOPEDIA_SEARCH_PLACEHOLDER')}
        value={searchTerm}
        onChange={onSearchChange}
      />

      {speciesList.length > 0 ? (
        viewFormat === 'table' ? (
          <DigitalEncyclopediaGrid
            speciesList={speciesList}
            sortMethod={sortMethod}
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
