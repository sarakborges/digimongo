import { DIGIMON_SPECIES } from '@/Constants/Digimon.constants'

import { useDigitalEncyclopediaStore } from '@/stores/digitalEncyclopedia.store'

import { useDigimonDetailsCarousel } from '@/Helpers/Systems/DigimonDetails'

import { DigitalEncyclopediaDetail } from '@/Components/organisms/DigitalEncyclopediaDetail'
import type { DigitalEncyclopediaScreenContentProps } from '@/Components/organisms/DigitalEncyclopediaScreenContent/DigitalEncyclopediaScreenContent.type'
import { DigitalEncyclopediaList } from '@/Components/organisms/DigitalEncyclopediaList'
import { ContentPanel } from '@/Components/molecules/ContentPanel'
import { SwipePages } from '@/Components/molecules/SwipePages'

export function DigitalEncyclopediaScreenContent({
  allSpeciesList,
  sortMethod,
  viewFormat
}: DigitalEncyclopediaScreenContentProps) {
  const selectedSpeciesId = useDigitalEncyclopediaStore(
    (state) => state.selectedSpeciesId
  )
  const selectSpecies = useDigitalEncyclopediaStore(
    (state) => state.selectSpecies
  )
  const selectedSpecies = selectedSpeciesId
    ? DIGIMON_SPECIES[selectedSpeciesId]
    : undefined
  const tabValues = allSpeciesList.map(({ id }) => id)
  const selectedIndex = selectedSpeciesId
    ? tabValues.indexOf(selectedSpeciesId)
    : -1
  const carousel = useDigimonDetailsCarousel({
    canNavigatePrevious: selectedIndex > 0,
    canNavigateNext: selectedIndex >= 0 && selectedIndex < tabValues.length - 1,
    onNavigate: (direction) => {
      const speciesId = tabValues[selectedIndex + direction]
      if (speciesId) selectSpecies(speciesId)
    }
  })

  return (
    <>
      <div hidden={Boolean(selectedSpecies)}>
        <DigitalEncyclopediaList
          allSpeciesList={allSpeciesList}
          sortMethod={sortMethod}
          viewFormat={viewFormat}
        />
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
              <DigitalEncyclopediaDetail
                species={DIGIMON_SPECIES[speciesId]}
              />
            )}
          />
        </ContentPanel>
      )}
    </>
  )
}
