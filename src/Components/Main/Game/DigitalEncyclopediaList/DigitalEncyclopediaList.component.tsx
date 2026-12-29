import { useMemo, useState } from 'react'

import { getTextLocale, getTexts } from '@/Helpers/Language'
import { getDigitalEncyclopediaSortGroupLabel } from '@/Helpers/Systems/Encyclopedia'

import { HeaderSearch } from '@/DesignSystem/HeaderSearch'

import { DigimonArtwork } from '@/Components/Main/Game/DigimonArtwork'
import '@/Components/Main/Game/DigitalEncyclopediaList/DigitalEncyclopediaList.style.css'
import type { DigitalEncyclopediaListProps } from '@/Components/Main/Game/DigitalEncyclopediaList/DigitalEncyclopediaList.type'
import { GameDataView } from '@/Components/Main/Game/GameDataView'
import { GameScreenContentPanel } from '@/Components/Main/Game/GameScreenContentPanel'
import { GameScreenScrollArea } from '@/Components/Main/Game/GameScreenScrollArea'

export function DigitalEncyclopediaList({
  allSpeciesList,
  sortMethod,
  viewFormat,
  onSelectSpecies,
  hidden
}: DigitalEncyclopediaListProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const locale = getTextLocale()
  const normalizedSearch = searchTerm.trim().toLocaleLowerCase(locale)
  const speciesList = useMemo(() => {
    if (!normalizedSearch) return allSpeciesList

    return allSpeciesList.filter((species) =>
      [
        species.name,
        species.japaneseName,
        species.stage,
        species.attribute,
        ...species.fields
      ].some((value) =>
        value.toLocaleLowerCase(locale).includes(normalizedSearch)
      )
    )
  }, [allSpeciesList, locale, normalizedSearch])

  return (
    <GameScreenContentPanel
      enterAnimation="slide-in-from-left"
      hidden={hidden}
    >
      <HeaderSearch
        id="digital-encyclopedia-search"
        label={getTexts('GAME_ENCYCLOPEDIA_SEARCH_LABEL')}
        placeholder={getTexts('GAME_ENCYCLOPEDIA_SEARCH_PLACEHOLDER')}
        value={searchTerm}
        onChange={setSearchTerm}
      />

      {speciesList.length > 0 ? (
        <GameScreenScrollArea>
          <GameDataView
            items={speciesList}
            displayFormat={viewFormat}
            getGroupLabel={(species) =>
              getDigitalEncyclopediaSortGroupLabel(species, sortMethod, locale)
            }
            getKey={(species) => species.id}
            getPresentation={(species) => ({
              visual: (
                <DigimonArtwork
                  className="game-data-view-entry-artwork"
                  src={species.image}
                  alt=""
                  loading="lazy"
                  draggable={false}
                />
              ),
              title: species.name,
              meta: species.stage,
              description: species.stage,
              ariaLabel: species.name
            })}
            onSelect={(species) => onSelectSpecies(species.id)}
          />
        </GameScreenScrollArea>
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
