import type { FC } from 'react'

import type {
  CapturedDigimon,
  DigimonCollectionSort,
  DigimonSpecies,
  PlayerDigitama
} from '../../../../Types'

import { DigimonCollectionScreen } from '../DigimonCollectionScreen'
import { DigimonDetailsScreen } from '../DigimonDetailsScreen'

import './GameCollectionLayer.style.css'

type GameCollectionLayerProps = {
  screen: 'collection' | 'details' | null
  collection: CapturedDigimon[]
  digitamas: PlayerDigitama[]
  speciesById: Record<string, DigimonSpecies>
  sortPreferences: DigimonCollectionSort
  selectedDigimon?: CapturedDigimon
  previousDigimon?: CapturedDigimon
  nextDigimon?: CapturedDigimon
  digitalEnergy: number
  speciesCodes: Record<string, number>
  selectedIndex: number
  visibleCount: number
  onBack: () => void
  onSelect: (digimon: CapturedDigimon) => void
  onVisibleIdsChange: (ids: string[]) => void
  onSortPreferencesChange: (sort: DigimonCollectionSort) => void
  onTrain: () => void
  onRename: (digimonId: string, nickname: string) => void
  onBackFromDetails: () => void
  onDecompose: () => void
  onNavigate: (direction: -1 | 1) => void
}

export const GameCollectionLayer: FC<GameCollectionLayerProps> = ({
  screen,
  collection,
  digitamas,
  speciesById,
  sortPreferences,
  selectedDigimon,
  previousDigimon,
  nextDigimon,
  digitalEnergy,
  speciesCodes,
  selectedIndex,
  visibleCount,
  onBack,
  onSelect,
  onVisibleIdsChange,
  onSortPreferencesChange,
  onTrain,
  onRename,
  onBackFromDetails,
  onDecompose,
  onNavigate
}) => (
  <div className="game-collection-layer">
    {(screen === 'collection' || screen === 'details') && (
      <DigimonCollectionScreen
        collection={collection}
        digitamas={digitamas}
        speciesById={speciesById}
        hidden={screen === 'details'}
        sortPreferences={sortPreferences}
        onBack={onBack}
        onSelect={onSelect}
        onVisibleDigimonIdsChange={onVisibleIdsChange}
        onSortPreferencesChange={onSortPreferencesChange}
      />
    )}

    {screen === 'details' && selectedDigimon && (
      <DigimonDetailsScreen
        digimon={selectedDigimon}
        species={speciesById[selectedDigimon.speciesId]}
        previousDigimon={previousDigimon}
        previousSpecies={
          previousDigimon
            ? speciesById[previousDigimon.speciesId]
            : undefined
        }
        nextDigimon={nextDigimon}
        nextSpecies={nextDigimon ? speciesById[nextDigimon.speciesId] : undefined}
        digitalEnergy={digitalEnergy}
        speciesCodes={speciesCodes}
        onTrain={onTrain}
        onRename={onRename}
        onBack={onBackFromDetails}
        onDecompose={onDecompose}
        onNavigate={onNavigate}
        canNavigatePrevious={selectedIndex > 0}
        canNavigateNext={selectedIndex >= 0 && selectedIndex < visibleCount - 1}
      />
    )}
  </div>
)
