import type { GameSceneController } from '../GameScene/GameScene.type'
import { GameCollectionLayer } from '../GameCollectionLayer'
import { GameMenuLayer } from '../GameMenuLayer'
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
  return (
    <>
      <GameMenuLayer {...getGameMenuLayerProps(controller)} />
      <GameCollectionLayer {...getGameCollectionLayerProps(controller)} />
      <GameTransitionLayer
        captureFlashVisible={controller.captureFlashVisible}
        screenTransitionKey={controller.screenTransitionKey}
        levelUpLevel={controller.levelUpLevel}
        onCaptureFlashEnd={controller.handleCaptureFlashEnd}
        onTransitionEnd={controller.completeTransition}
        onCloseLevelUp={controller.dismissLevelUp}
      />
    </>
  )
}
