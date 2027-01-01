import type { DigitalEncyclopediaScreenContentProps } from './DigitalEncyclopediaScreenContent.Type'
import { useDigitalEncyclopediaStore } from '@/Stores/DigitalEncyclopedia.Store'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.Constants'

import { useDigimonDetailsCarousel } from '@/Helpers/Systems/DigimonDetails/Index'

import { ContentPanel } from '@/Components/Molecules/ContentPanel/Index'
import { SwipePages } from '@/Components/Molecules/SwipePages/Index'
import { DigitalEncyclopediaDetail } from '@/Components/Organisms/DigitalEncyclopediaDetail/Index'
import { DigitalEncyclopediaList } from '@/Components/Organisms/DigitalEncyclopediaList/Index'

export function DigitalEncyclopediaScreenContent({
  allSpeciesList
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
        <DigitalEncyclopediaList allSpeciesList={allSpeciesList} />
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
