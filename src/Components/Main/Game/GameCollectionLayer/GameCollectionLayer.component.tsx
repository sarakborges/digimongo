import { useMemo } from 'react'
import type { FC } from 'react'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.constants'

import { readPlayerCollection } from '@/Helpers/Systems/Collection'
import { usePlayerDigitamas } from '@/Helpers/Systems/Digitamas'
import { usePlayerCloudState } from '@/Helpers/Systems/PlayerCloud'
import { usePlayerProfile } from '@/Helpers/Systems/Profile'

import { DigimonCollectionScreen } from '@/Components/Main/Game/DigimonCollectionScreen'
import { DigimonDetailsScreen } from '@/Components/Main/Game/DigimonDetailsScreen'
import type { GameCollectionLayerProps } from '@/Components/Main/Game/GameCollectionLayer/GameCollectionLayer.type'

export const GameCollectionLayer: FC<GameCollectionLayerProps> = ({
  screen,
  selectedDigimon,
  previousDigimon,
  nextDigimon,
  selectedIndex,
  visibleCount,
  onBack,
  onSelect,
  onVisibleIdsChange,
  onTrain,
  onEvolve,
  onRename,
  onBackFromDetails,
  onDecompose,
  onNavigate
}) => {
  const { data: storedCollection } = usePlayerCloudState(
    (state) => state.collection
  )
  const collection = useMemo(
    () => readPlayerCollection(storedCollection),
    [storedCollection]
  )
  const { digitamas } = usePlayerDigitamas()
  const { profile } = usePlayerProfile()
  const speciesById = DIGIMON_SPECIES

  return (
    <>
      {(screen === 'collection' || screen === 'details') && (
        <DigimonCollectionScreen
          collection={collection}
          digitamas={digitamas}
          speciesById={speciesById}
          hidden={screen === 'details'}
          sortPreferences={profile?.digimonCollectionSort}
          onBack={onBack}
          onSelect={onSelect}
          onVisibleDigimonIdsChange={onVisibleIdsChange}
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
          nextSpecies={
            nextDigimon ? speciesById[nextDigimon.speciesId] : undefined
          }
          onTrain={onTrain}
          onEvolve={onEvolve}
          onRename={onRename}
          onBack={onBackFromDetails}
          onDecompose={onDecompose}
          onNavigate={onNavigate}
          canNavigatePrevious={selectedIndex > 0}
          canNavigateNext={selectedIndex >= 0 && selectedIndex < visibleCount - 1}
        />
      )}
    </>
  )
}
