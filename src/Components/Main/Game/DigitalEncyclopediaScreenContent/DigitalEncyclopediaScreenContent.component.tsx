import type { DigimonSpecies } from '../../../../Types'
import { DigitalEncyclopediaDetail } from '../DigitalEncyclopediaDetail'
import { DigitalEncyclopediaList } from '../DigitalEncyclopediaList'
import { GameScreenContentPanel } from '../GameScreenContentPanel'
import { GameTabsSwipePages } from '../GameTabs'

import { useGameTabsSwipe } from '../../../../Helpers/Systems/GameTabs'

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
  const swipe = useGameTabsSwipe({
    activeTab: selectedSpecies?.id ?? tabValues[0] ?? '',
    tabValues,
    onNavigate: onSelectSpecies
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
      data-game-tabs-swipe
      onPointerDown={swipe.handlePointerDown}
      onPointerMove={swipe.handlePointerMove}
      onPointerUp={swipe.handlePointerUp}
      onPointerCancel={swipe.handlePointerCancel}
    >
      <GameTabsSwipePages
        activeTab={selectedSpecies.id}
        tabValues={tabValues}
        pageStyle={swipe.pageStyle}
        interactionClass={swipe.interactionClass}
        onTransitionEnd={swipe.handleTransitionEnd}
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
