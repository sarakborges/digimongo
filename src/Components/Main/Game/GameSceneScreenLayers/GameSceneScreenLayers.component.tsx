import { GameCollectionLayer } from '../GameCollectionLayer'
import { GameMenuLayer } from '../GameMenuLayer'
import type { GameSceneController } from '../GameScene/GameScene.type'
import { GameTransitionLayer } from '../GameTransitionLayer'
import { getGameCollectionLayerProps } from './getGameCollectionLayerProps.helper'
import { getGameMenuLayerProps } from './getGameMenuLayerProps.helper'

import './GameSceneScreenLayers.style.css'

type GameSceneScreenLayersProps = {
  controller: GameSceneController
}

export function GameSceneScreenLayers({
  controller
}: GameSceneScreenLayersProps) {
  const {
    captureFlashVisible,
    handleCaptureFlashEnd,
    screenTransitionKey,
    completeTransition,
    levelUpLevel,
    dismissLevelUp
  } = controller

  return (
    <>
      <GameMenuLayer {...getGameMenuLayerProps(controller)} />
      <GameCollectionLayer {...getGameCollectionLayerProps(controller)} />
      <GameTransitionLayer
        captureFlashVisible={captureFlashVisible}
        screenTransitionKey={screenTransitionKey}
        levelUpLevel={levelUpLevel}
        onCaptureFlashEnd={handleCaptureFlashEnd}
        onTransitionEnd={completeTransition}
        onCloseLevelUp={dismissLevelUp}
      />
    </>
  )
}
