import { DigitalEncyclopediaDetail } from '../DigitalEncyclopediaDetail'
import { DigitalEncyclopediaList } from '../DigitalEncyclopediaList'
import { GameScreenContentPanel } from '../GameScreenContentPanel'
import { GameSwipePages } from '../GameSwipePages'
import type { DigitalEncyclopediaScreenContentProps } from './DigitalEncyclopediaScreenContent.type'

import { useDigimonDetailsCarousel } from '../../../../Helpers/Systems/DigimonDetails'

import './DigitalEncyclopediaScreenContent.style.css'

export function DigitalEncyclopediaScreenContent({
  allSpeciesList,
  speciesById,
  selectedSpecies,
  speciesList,
  searchTerm,
  viewFormat,
  onSearchChange,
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

  if (!selectedSpecies) {
    return (
      <DigitalEncyclopediaList
        speciesList={speciesList}
        searchTerm={searchTerm}
        viewFormat={viewFormat}
        onSearchChange={onSearchChange}
        onSelectSpecies={onSelectSpecies}
      />
    )
  }

  return (
    <GameScreenContentPanel
      key={selectedSpecies.id}
      variant="detail-carousel"
      onPointerDown={carousel.handlePointerDown}
      onPointerMove={carousel.handlePointerMove}
      onPointerUp={carousel.handlePointerUp}
      onPointerCancel={carousel.handlePointerCancel}
    >
      <GameSwipePages
        items={tabValues}
        activeIndex={selectedIndex}
        getKey={(item) => item}
        pageStyle={carousel.pageStyle}
        interactionState={carousel.interactionState}
        onTransitionEnd={carousel.handleTransitionEnd}
        renderPage={(speciesId) => (
          <DigitalEncyclopediaDetail
            species={speciesById[speciesId]}
            onSelectSpecies={onSelectSpecies}
          />
        )}
      />
    </GameScreenContentPanel>
  )
}
