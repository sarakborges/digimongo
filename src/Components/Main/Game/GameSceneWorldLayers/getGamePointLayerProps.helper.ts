import type { GameSceneController } from '../GameScene/GameScene.type'

type GamePointLayerProps = Parameters<
  typeof import('../GamePointLayer').GamePointLayer
>[0]

export function getGamePointLayerProps(
  controller: GameSceneController
): GamePointLayerProps {
  const { profile, selectedPointOfInterest, enqueueGameToast } = controller

  return {
    pointOfInterest: selectedPointOfInterest
      ? {
          ...selectedPointOfInterest,
          cooldownUntil:
            profile.pointOfInterestCooldowns?.[selectedPointOfInterest.id]
        }
      : null,
    dungeon: controller.selectedDungeon,
    showPoiIntroduction: !profile.seenPages.includes('poi'),
    showDungeonIntroduction: !profile.seenPages.includes('dungeon'),
    onDismissPoiIntroduction: controller.markPoiIntroductionSeen,
    onDismissDungeonIntroduction: controller.markDungeonIntroductionSeen,
    onCollectReward: controller.handleCollectPointOfInterestReward,
    onToast: enqueueGameToast,
    onClosePointOfInterest: controller.handleClosePointOfInterest,
    onCloseDungeon: controller.handleCloseDungeon
  }
}
