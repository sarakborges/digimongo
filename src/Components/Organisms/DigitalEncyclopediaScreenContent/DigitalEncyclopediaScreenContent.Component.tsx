import { useMemo, useState } from 'react'

import type { DigitalEncyclopediaScreenContentProps } from './DigitalEncyclopediaScreenContent.Type'

import { useDigitalEncyclopediaStore } from '@/Stores/DigitalEncyclopedia.Store'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.Constants'

import { getTextLocale, getTexts } from '@/Helpers/Language/Index'
import { matchesSearchTerm } from '@/Helpers/Search/MatchesSearchTerm.Helper'
import { useDigimonDetailsCarousel } from '@/Helpers/Systems/DigimonDetails/Index'
import { getDigitalEncyclopediaSortGroupLabel } from '@/Helpers/Systems/Encyclopedia/Index'
import { groupSortedItems } from '@/Helpers/Systems/Sorting/Index'

import { HeaderSearch } from '@/DesignSystem/HeaderSearch/Index'

import { DigimonArtwork } from '@/Components/Atoms/DigimonArtwork/Index'
import { ScrollArea } from '@/Components/Atoms/ScrollArea/Index'
import { ContentPanel } from '@/Components/Molecules/ContentPanel/Index'
import { SwipePages } from '@/Components/Molecules/SwipePages/Index'
import { DataView } from '@/Components/Organisms/DataView/Index'
import { DigitalEncyclopediaDetail } from '@/Components/Organisms/DigitalEncyclopediaDetail/Index'

import './DigitalEncyclopediaScreenContent.Style.css'

export function DigitalEncyclopediaScreenContent({
  allSpeciesList
}: DigitalEncyclopediaScreenContentProps) {
  const selectedSpeciesId = useDigitalEncyclopediaStore(
    (state) => state.selectedSpeciesId
  )
  const selectSpecies = useDigitalEncyclopediaStore(
    (state) => state.selectSpecies
  )
  const sortMethod = useDigitalEncyclopediaStore((state) => state.sortMethod)
  const viewFormat = useDigitalEncyclopediaStore((state) => state.viewFormat)
  const [searchTerm, setSearchTerm] = useState('')
  const locale = getTextLocale()
  const normalizedSearch = searchTerm.trim().toLocaleLowerCase(locale)
  const selectedSpecies = selectedSpeciesId
    ? DIGIMON_SPECIES[selectedSpeciesId]
    : undefined
  const speciesList = useMemo(() => {
    if (!normalizedSearch) return allSpeciesList

    return allSpeciesList.filter((species) =>
      matchesSearchTerm(
        [
          species.name,
          species.japaneseName,
          species.stage,
          species.attribute,
          ...species.fields
        ],
        normalizedSearch,
        locale
      )
    )
  }, [allSpeciesList, locale, normalizedSearch])
  const groups = useMemo(
    () =>
      groupSortedItems(speciesList, (species) =>
        getDigitalEncyclopediaSortGroupLabel(species, sortMethod, locale)
      ),
    [locale, sortMethod, speciesList]
  )
  const tabValues = allSpeciesList.map(({ id }) => id)
  const selectedIndex = selectedSpeciesId
    ? tabValues.indexOf(selectedSpeciesId)
    : -1
  const carousel = useDigimonDetailsCarousel({
    canNavigatePrevious: selectedIndex > 0,
    canNavigateNext:
      selectedIndex >= 0 && selectedIndex < tabValues.length - 1,
    onNavigate: (direction) => {
      const speciesId = tabValues[selectedIndex + direction]
      if (speciesId) selectSpecies(speciesId)
    }
  })

  return (
    <>
      <div hidden={Boolean(selectedSpecies)}>
        <ContentPanel enterAnimation="slide-in-from-left">
          <HeaderSearch
            label={getTexts('GAME_ENCYCLOPEDIA_SEARCH_LABEL')}
            placeholder={getTexts('GAME_ENCYCLOPEDIA_SEARCH_PLACEHOLDER')}
            value={searchTerm}
            onChange={setSearchTerm}
          />

          {speciesList.length > 0 ? (
            <ScrollArea>
              <DataView
                groups={groups}
                displayFormat={viewFormat}
                getPresentation={(species) => ({
                  visual: (
                    <DigimonArtwork
                      className="data-view-entry-artwork"
                      src={species.image}
                      alt=""
                      loading="lazy"
                      draggable={false}
                    />
                  ),
                  title: species.name,
                  meta: species.stage
                })}
                onSelect={(species) => selectSpecies(species.id)}
              />
            </ScrollArea>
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
        </ContentPanel>
      </div>
      {selectedSpecies && (
        <ContentPanel
          key={selectedSpecies.id}
          touchAction="pan-y"
          enterAnimation="slide-in-from-right"
          onPointerDown={carousel.handlePointerDown}
          onPointerMove={carousel.handlePointerMove}
          onPointerUp={carousel.handlePointerUp}
          onPointerCancel={carousel.handlePointerCancel}
        >
          <SwipePages
            items={tabValues}
            activeIndex={selectedIndex}
            pageStyle={carousel.pageStyle}
            onTransitionEnd={carousel.handleTransitionEnd}
            renderPage={(speciesId) => (
              <DigitalEncyclopediaDetail species={DIGIMON_SPECIES[speciesId]} />
            )}
          />
        </ContentPanel>
      )}
    </>
  )
}
