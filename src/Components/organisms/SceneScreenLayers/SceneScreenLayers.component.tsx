import { dispatchDigimonDetailsAction } from '@/Helpers/Systems/DigimonDetails/dispatchDigimonDetailsAction.helper'
import { useGameNavigation } from '@/Helpers/Systems/Navigation'

import { useDigimonCollectionStore } from '@/stores/digimonCollection.store'

import { ScreenTransition } from '@/Components/templates/ScreenTransition'
import { DigimonCollectionScreen } from '@/Components/pages/DigimonCollectionScreen'
import { DigimonDetailsScreen } from '@/Components/pages/DigimonDetailsScreen'
import { MenuLayer } from '@/Components/organisms/MenuLayer'
import { RequestOverlay } from '@/Components/organisms/RequestOverlay'
import type { SceneScreenLayersProps } from '@/Components/organisms/SceneScreenLayers/SceneScreenLayers.type'
import '@/Components/organisms/SceneScreenLayers/SceneScreenLayers.style.css'

export function SceneScreenLayers({
  collection,
  capture,
  onLogout
}: SceneScreenLayersProps) {
  const navigation = useGameNavigation()
  const { activeGameScreen } = navigation
  const selectedDigimonId = useDigimonCollectionStore(
    (state) => state.selectedDigimonId
  )

  return (
    <>
      <MenuLayer onLogout={onLogout} />
      {(activeGameScreen === 'collection' || activeGameScreen === 'details') && (
        <DigimonCollectionScreen hidden={activeGameScreen === 'details'} />
      )}
      {activeGameScreen === 'details' && selectedDigimonId && (
        <DigimonDetailsScreen
          onAction={(action) =>
            dispatchDigimonDetailsAction(
              action,
              collection.handleTrain,
              collection.handleEvolve,
              collection.handleRename,
              collection.handleDecompose
            )
          }
        />
      )}
      {capture.captureFlashVisible && (
        <div
          className="game-capture-transition"
          aria-hidden="true"
          onAnimationEnd={capture.handleCaptureFlashEnd}
        />
      )}
      <ScreenTransition
        transitionKey={navigation.screenTransitionKey}
        onTransitionEnd={navigation.completeTransition}
      />
      <RequestOverlay forceVisible={capture.isSavingCapture} />
    </>
  )
}
