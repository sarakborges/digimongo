import { DIGIMON_SPECIES } from '@/Constants/Digimon.constants'

import { useDigimonDetailsCarousel } from '@/Helpers/Systems/DigimonDetails'

import { DigitalEncyclopediaDetail } from '@/Components/organisms/DigitalEncyclopediaDetail'
import type { DigitalEncyclopediaScreenContentProps } from '@/Components/organisms/DigitalEncyclopediaScreenContent/DigitalEncyclopediaScreenContent.type'
import { DigitalEncyclopediaList } from '@/Components/organisms/DigitalEncyclopediaList'
import { ContentPanel } from '@/Components/molecules/ContentPanel'
import { SwipePages } from '@/Components/molecules/SwipePages'

export function DigitalEncyclopediaScreenContent({
  allSpeciesList,
  selectedSpecies,
  sortMethod,
  viewFormat,
  onSelectSpecies
}: DigitalEncyclopediaScreenContentProps) {
  const tabValues = allSpeciesList.map(({ id }) => id)
  const selectedIndex = selectedSpecies
    ? tabValues.indexOf(selectedSpecies.id)
    : -1
  const carousel = useDigimonDetailsCarousel({
    canNavigatePrevious: selectedIndex > 0,
    canNavigateNext: selectedIndex >= 0 && selectedIndex < tabValues.length - 1,
    onNavigate: (direction) => {
      const speciesId = tabValues[selectedIndex + direction]
      if (speciesId) onSelectSpecies(speciesId)
    }
  })

  return (
    <>
      <div hidden={Boolean(selectedSpecies)}>
        <DigitalEncyclopediaList
          allSpeciesList={allSpeciesList}
          sortMethod={sortMethod}
          viewFormat={viewFormat}
          onSelectSpecies={onSelectSpecies}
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
            getKey={(item) => item}
            pageStyle={carousel.pageStyle}
            interactionState={carousel.interactionState}
            onTransitionEnd={carousel.handleTransitionEnd}
            renderPage={(speciesId) => (
              <DigitalEncyclopediaDetail
                species={DIGIMON_SPECIES[speciesId]}
                onSelectSpecies={onSelectSpecies}
              />
            )}
          />
        </ContentPanel>
      )}
    </>
  )
}
