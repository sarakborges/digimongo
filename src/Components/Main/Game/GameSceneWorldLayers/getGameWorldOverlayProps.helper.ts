import type { GameSceneController } from '../GameScene/GameScene.type'

type GameWorldOverlayProps = Parameters<
  typeof import('../GameWorldOverlay').GameWorldOverlay
>[0]

export function getGameWorldOverlayProps(
  controller: GameSceneController
): GameWorldOverlayProps {
  return {
    isMapActive: controller.isMapActive,
    toasts: controller.gameToasts,
    onJoystickInput: controller.handleJoystickInput,
    onDismissToast: controller.dismissGameToast,
    onOpenMenu: controller.handleOpenMenu,
    onOpenProfile: controller.handleOpenProfile,
    onOpenQuests: controller.handleOpenQuests
  }
}
