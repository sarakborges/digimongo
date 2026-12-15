import { GameCollectionLayer } from '../GameCollectionLayer'
import { GameMenuLayer } from '../GameMenuLayer'
import type { GameSceneController } from '../GameScene/GameScene.type'
import { GameTransitionLayer } from '../GameTransitionLayer'
import { getGameCollectionLayerProps } from './getGameCollectionLayerProps.helper'
import { getGameMenuLayerProps } from './getGameMenuLayerProps.helper'

import './GameSceneScreenLayers.style.css'

type GameSceneScreenLayersProps = {
  controller: GameSceneController
  onLogout: () => void
}

export function GameSceneScreenLayers({
  controller,
  onLogout
}: GameSceneScreenLayersProps) {
  const suppressRequestOverlay =
    controller.activeGameScreen === 'encyclopedia' ||
    controller.activeGameScreen === 'research'
  const {
    captureFlashVisible,
    loadingFinished,
    isSavingCapture,
    handleCaptureFlashEnd,
    screenTransitionKey,
    completeTransition,
    levelUpLevel,
    activeGameScreen,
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
        levelUpLevel={activeGameScreen === 'map' ? levelUpLevel : null}
        suppressRequestOverlay={suppressRequestOverlay}
        onCaptureFlashEnd={handleCaptureFlashEnd}
        onTransitionEnd={completeTransition}
        onCloseLevelUp={dismissLevelUp}
      />
    </>
  )
}
