import type { DigimonSpecies } from '../../../../Types'
import { DigitalEncyclopediaDetail } from '../DigitalEncyclopediaDetail'
import { DigitalEncyclopediaList } from '../DigitalEncyclopediaList'
import { GameTabsSwipePages } from '../GameTabs'

import { useDigimonDetailsCarousel } from '../../../../Helpers/Systems/DigimonDetails'

import './DigitalEncyclopediaScreenContent.style.css'

type DigitalEncyclopediaScreenContentProps = {
  allSpeciesList: DigimonSpecies[]
  speciesById: Record<string, DigimonSpecies>
  selectedSpecies?: DigimonSpecies
  speciesList: DigimonSpecies[]
  searchTerm: string
  viewFormat: 'table' | 'list'
  onSearchChange: (value: string) => void
  onSelectSpecies: (speciesId: string) => void
}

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

  return (
    <div
      key={selectedSpecies?.id ?? 'list'}
      className={
        selectedSpecies
          ? 'digital-encyclopedia-screen-panel digital-encyclopedia-screen-panel-detail'
          : 'digital-encyclopedia-screen-panel digital-encyclopedia-screen-panel-list'
      }
    >
      {selectedSpecies ? (
        <div
          className="digital-encyclopedia-screen-detail-carousel"
          onPointerDown={carousel.handlePointerDown}
          onPointerMove={carousel.handlePointerMove}
          onPointerUp={carousel.handlePointerUp}
          onPointerCancel={carousel.handlePointerCancel}
        >
          <GameTabsSwipePages
            activeTab={selectedSpecies.id}
            tabValues={tabValues}
            pageStyle={carousel.pageStyle}
            interactionClass={carousel.interactionClass}
            onTransitionEnd={carousel.handleTransitionEnd}
            renderTab={(speciesId) => (
              <DigitalEncyclopediaDetail
                species={speciesById[speciesId]}
                onSelectSpecies={onSelectSpecies}
              />
            )}
          />
        </div>
      ) : (
        <DigitalEncyclopediaList
          speciesList={speciesList}
          searchTerm={searchTerm}
          viewFormat={viewFormat}
          onSearchChange={onSearchChange}
          onSelectSpecies={onSelectSpecies}
        />
      )}
    </div>
  )
}
