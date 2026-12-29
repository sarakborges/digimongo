import type { FC } from 'react'

import { DigimonCollectionScreen } from '@/Components/Main/Game/DigimonCollectionScreen'
import { DigimonDetailsScreen } from '@/Components/Main/Game/DigimonDetailsScreen'
import type { GameCollectionLayerProps } from '@/Components/Main/Game/GameCollectionLayer/GameCollectionLayer.type'

export const GameCollectionLayer: FC<GameCollectionLayerProps> = ({
  screen,
  selectedDigimon,
  previousDigimon,
  nextDigimon,
  onBack,
  onSelect,
  onVisibleIdsChange,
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
        hidden={screen === 'details'}
        onBack={onBack}
        onSelect={onSelect}
        onVisibleDigimonIdsChange={onVisibleIdsChange}
      />
    )}

    {screen === 'details' && selectedDigimon && (
      <DigimonDetailsScreen
        digimon={selectedDigimon}
        previousDigimon={previousDigimon}
        nextDigimon={nextDigimon}
        onTrain={onTrain}
        onEvolve={onEvolve}
        onRename={onRename}
        onBack={onBackFromDetails}
        onDecompose={onDecompose}
        onNavigate={onNavigate}
      />
    )}
  </>
)
