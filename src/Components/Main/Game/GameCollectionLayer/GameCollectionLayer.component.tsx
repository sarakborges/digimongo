import type { FC } from 'react'

import { dispatchDigimonDetailsAction } from '@/Helpers/Systems/DigimonDetails/dispatchDigimonDetailsAction.helper'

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
        pages={[
          ...(previousDigimon ? [previousDigimon] : []),
          selectedDigimon,
          ...(nextDigimon ? [nextDigimon] : [])
        ]}
        activeIndex={previousDigimon ? 1 : 0}
        onNavigate={(target) =>
          target === 'back' ? onBackFromDetails() : onNavigate(target)
        }
        onAction={(action) =>
          dispatchDigimonDetailsAction(
            action,
            onTrain,
            onEvolve,
            onRename,
            onDecompose
          )
        }
      />
    )}
  </>
)
