import { getTextLocale, getTexts } from '@/Helpers/Language'
import { getDigitalEncyclopediaSortGroupLabel } from '@/Helpers/Systems/Encyclopedia'

import { GameDataTableEntry } from '@/DesignSystem/GameDataTableEntry'
import { HeaderSearch } from '@/DesignSystem/HeaderSearch'

import { DigimonArtwork } from '@/Components/Main/Game/DigimonArtwork'
import { DigimonList } from '@/Components/Main/Game/DigimonList'
import type { DigitalEncyclopediaListProps } from '@/Components/Main/Game/DigitalEncyclopediaList/DigitalEncyclopediaList.type'
import { GameDataGrid } from '@/Components/Main/Game/GameDataGrid'
import { GameScreenContentPanel } from '@/Components/Main/Game/GameScreenContentPanel'
import { GameScreenScrollArea } from '@/Components/Main/Game/GameScreenScrollArea'

import '@/Components/Main/Game/DigitalEncyclopediaList/DigitalEncyclopediaList.style.css'

export function DigitalEncyclopediaList({
  speciesList,
  sortMethod,
  searchTerm,
  viewFormat,
  onSearchChange,
  onSelectSpecies
}: DigitalEncyclopediaListProps) {
  const locale = getTextLocale()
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
      locale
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
          <GameScreenScrollArea>
            <GameDataGrid
              items={speciesList}
              getGroupLabel={(species) =>
                getDigitalEncyclopediaSortGroupLabel(
                  species,
                  sortMethod,
                  locale
                )
              }
              getKey={(species) => species.id}
              renderItem={(species) => (
                <GameDataTableEntry
                  visual={
                    <DigimonArtwork
                      src={species.image}
                      alt=""
                      loading="lazy"
                      draggable={false}
                    />
                  }
                  title={species.name}
                  meta={species.stage}
                  ariaLabel={species.name}
                  onClick={() => onSelectSpecies(species.id)}
                />
              )}
            />
          </GameScreenScrollArea>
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
