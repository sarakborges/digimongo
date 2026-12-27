import type { FC } from 'react'

import { DigimonCollectionScreen } from '@/Components/Main/Game/DigimonCollectionScreen'
import { DigimonDetailsScreen } from '@/Components/Main/Game/DigimonDetailsScreen'
import type { GameCollectionLayerProps } from '@/Components/Main/Game/GameCollectionLayer/GameCollectionLayer.type'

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
  fieldCodes,
  attributeCodes,
  selectedIndex,
  visibleCount,
  onBack,
  onSelect,
  onVisibleIdsChange,
  onSortPreferencesChange,
  onTrain,
  onEvolve,
  onRename,
  onBackFromDetails,
  onDecompose,
  onNavigate
}) => (
  <>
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
          previousDigimon ? speciesById[previousDigimon.speciesId] : undefined
        }
        nextDigimon={nextDigimon}
        nextSpecies={
          nextDigimon ? speciesById[nextDigimon.speciesId] : undefined
        }
        digitalEnergy={digitalEnergy}
        speciesCodes={speciesCodes}
        fieldCodes={fieldCodes}
        attributeCodes={attributeCodes}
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
