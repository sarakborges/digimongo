import { GameCollectionLayer } from '../GameCollectionLayer'
import { GameMenuLayer } from '../GameMenuLayer'
import { GameTransitionLayer } from '../GameTransitionLayer'
import type { GameSceneScreenLayersProps } from './GameSceneScreenLayers.type'
import { getGameCollectionLayerProps } from './getGameCollectionLayerProps.helper'
import { getGameMenuLayerProps } from './getGameMenuLayerProps.helper'

export function GameSceneScreenLayers({
  controller,
  onLogout
}: GameSceneScreenLayersProps) {
  const {
    captureFlashVisible,
    loadingFinished,
    isSavingCapture,
    handleCaptureFlashEnd,
    screenTransitionKey,
    completeTransition,
    levelUpLevel,
    isMapActive,
    dismissLevelUp
  } = controller

  return (
    <>
      <GameMenuLayer {...getGameMenuLayerProps(controller, onLogout)} />
      <GameCollectionLayer {...getGameCollectionLayerProps(controller)} />
      <GameTransitionLayer
        captureFlashVisible={captureFlashVisible}
        loadingFinished={loadingFinished}
        isSavingCapture={isSavingCapture}
        screenTransitionKey={screenTransitionKey}
        levelUpLevel={isMapActive ? levelUpLevel : null}
        onCaptureFlashEnd={handleCaptureFlashEnd}
        onTransitionEnd={completeTransition}
        onCloseLevelUp={dismissLevelUp}
      />
    </>
  )
}
