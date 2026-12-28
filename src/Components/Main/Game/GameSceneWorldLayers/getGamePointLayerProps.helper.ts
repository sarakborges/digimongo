import type { GamePointLayerProps } from '@/Components/Main/Game/GamePointLayer/GamePointLayer.type'
import type { GameSceneController } from '@/Components/Main/Game/GameScene/GameScene.type'

export function getGamePointLayerProps(
  controller: GameSceneController
): GamePointLayerProps {
  return {
    isCollectingReward: controller.isCollectingReward,
    pointOfInterest: controller.selectedPointOfInterest,
    dungeon: controller.selectedDungeon,
    onCollectReward: controller.handleCollectPointOfInterestReward,
    onClosePointOfInterest: controller.handleClosePointOfInterest,
    onCloseDungeon: controller.handleCloseDungeon
  }
}
