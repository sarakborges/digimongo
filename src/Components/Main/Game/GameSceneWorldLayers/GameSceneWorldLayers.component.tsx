import { GameCaptureLayer } from '../GameCaptureLayer'
import { GamePointLayer } from '../GamePointLayer'
import { GameWorldOverlay } from '../GameWorldOverlay'
import type { GameSceneController } from '../GameScene/GameScene.type'
import { getGameCaptureLayerProps } from './getGameCaptureLayerProps.helper'
import { getGamePointLayerProps } from './getGamePointLayerProps.helper'
import { getGameWorldOverlayProps } from './getGameWorldOverlayProps.helper'

import './GameSceneWorldLayers.style.css'

type GameSceneWorldLayersProps = {
  controller: GameSceneController
}

export function GameSceneWorldLayers({
  controller
}: GameSceneWorldLayersProps) {
  return (
    <>
      <GameWorldOverlay {...getGameWorldOverlayProps(controller)} />
      <GamePointLayer {...getGamePointLayerProps(controller)} />
      <GameCaptureLayer {...getGameCaptureLayerProps(controller)} />
    </>
  )
}
