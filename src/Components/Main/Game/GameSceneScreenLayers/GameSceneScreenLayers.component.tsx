import { GameCollectionLayer } from '@/Components/Main/Game/GameCollectionLayer'
import { GameMenuLayer } from '@/Components/Main/Game/GameMenuLayer'
import { GameTransitionLayer } from '@/Components/Main/Game/GameTransitionLayer'
import type { GameSceneScreenLayersProps } from '@/Components/Main/Game/GameSceneScreenLayers/GameSceneScreenLayers.type'
import { getGameCollectionLayerProps } from '@/Components/Main/Game/GameSceneScreenLayers/getGameCollectionLayerProps.helper'
import { getGameMenuLayerProps } from '@/Components/Main/Game/GameSceneScreenLayers/getGameMenuLayerProps.helper'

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
