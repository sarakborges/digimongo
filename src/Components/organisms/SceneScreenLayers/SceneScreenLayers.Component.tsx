import { useDigimonCollectionStore } from '@/stores/digimonCollection.store'
import { useGameNavigationStore } from '@/stores/gameNavigation.store'

import { ScreenTransition } from '@/Components/templates/ScreenTransition/Index'
import { DigimonCollectionScreen } from '@/Components/pages/DigimonCollectionScreen/Index'
import { DigimonDetailsScreen } from '@/Components/pages/DigimonDetailsScreen/Index'
import { MenuLayer } from '@/Components/organisms/MenuLayer/Index'
import { RequestOverlay } from '@/Components/organisms/RequestOverlay/Index'
import type { SceneScreenLayersProps } from '@/Components/organisms/SceneScreenLayers/SceneScreenLayers.Type'
import '@/Components/organisms/SceneScreenLayers/SceneScreenLayers.Style.css'

export function SceneScreenLayers({
  capture
}: SceneScreenLayersProps) {
  const activeGameScreen = useGameNavigationStore(
    (state) => state.activeGameScreen
  )
  const screenTransitionKey = useGameNavigationStore(
    (state) => state.screenTransitionKey
  )
  const completeTransition = useGameNavigationStore(
    (state) => state.completeTransition
  )
  const selectedDigimonId = useDigimonCollectionStore(
    (state) => state.selectedDigimonId
  )

  return (
    <>
      <MenuLayer />
      {(activeGameScreen === 'collection' || activeGameScreen === 'details') && (
        <DigimonCollectionScreen />
      )}
      {activeGameScreen === 'details' && selectedDigimonId && (
        <DigimonDetailsScreen />
      )}
      {capture.captureFlashVisible && (
        <div
          className="game-capture-transition"
          aria-hidden="true"
          onAnimationEnd={capture.handleCaptureFlashEnd}
        />
      )}
      <ScreenTransition
        transitionKey={screenTransitionKey}
        onTransitionEnd={completeTransition}
      />
      <RequestOverlay forceVisible={capture.isSavingCapture} />
    </>
  )
}
