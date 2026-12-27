import { GameCaptureLayer } from '@/Components/Main/Game/GameCaptureLayer'
import { GamePointLayer } from '@/Components/Main/Game/GamePointLayer'
import type { GameSceneWorldLayersProps } from '@/Components/Main/Game/GameSceneWorldLayers/GameSceneWorldLayers.type'
import { getGameCaptureLayerProps } from '@/Components/Main/Game/GameSceneWorldLayers/getGameCaptureLayerProps.helper'
import { getGamePointLayerProps } from '@/Components/Main/Game/GameSceneWorldLayers/getGamePointLayerProps.helper'
import { getGameWorldOverlayProps } from '@/Components/Main/Game/GameSceneWorldLayers/getGameWorldOverlayProps.helper'
import { GameWorldOverlay } from '@/Components/Main/Game/GameWorldOverlay'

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
