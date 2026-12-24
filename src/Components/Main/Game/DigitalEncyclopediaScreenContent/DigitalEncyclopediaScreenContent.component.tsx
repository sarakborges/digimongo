import { DigitalEncyclopediaDetail } from '../DigitalEncyclopediaDetail'
import { DigitalEncyclopediaList } from '../DigitalEncyclopediaList'
import { GameScreenContentPanel } from '../GameScreenContentPanel'
import { GameTabsSwipePages } from '../GameTabs'

import { useDigimonDetailsCarousel } from '../../../../Helpers/Systems/DigimonDetails'

import type { DigitalEncyclopediaScreenContentProps } from './DigitalEncyclopediaScreenContent.type'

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
      <GameTabsSwipePages
        activeTab={selectedSpecies.id}
        tabValues={tabValues}
        pageStyle={carousel.pageStyle}
        interactionState={carousel.interactionState}
        onTransitionEnd={carousel.handleTransitionEnd}
        renderTab={(speciesId) => (
          <DigitalEncyclopediaDetail
            species={speciesById[speciesId]}
            onSelectSpecies={onSelectSpecies}
          />
        )}
      />
    </GameScreenContentPanel>
  )
}
