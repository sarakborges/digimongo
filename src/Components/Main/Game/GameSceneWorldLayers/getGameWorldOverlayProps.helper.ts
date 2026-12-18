import type { GameSceneController } from '../GameScene/GameScene.type'

type GameWorldOverlayProps = Parameters<
  typeof import('../GameWorldOverlay').GameWorldOverlay
>[0]

export function getGameWorldOverlayProps(
  controller: GameSceneController
): GameWorldOverlayProps {
  return {
    isMapActive: controller.isMapActive,
    loadingFinished: controller.loadingFinished,
    error: controller.error,
    locationReady: controller.position !== null,
    playerSessionReady: controller.playerSessionReady,
    mapReady: controller.mapReady,
    pointsOfInterestReady: controller.pointsOfInterestReady,
    profileName: controller.profile.name,
    experience: controller.profile.experience,
    toasts: controller.gameToasts,
    onJoystickInput: controller.handleJoystickInput,
    onRetryLocation: controller.retryLocation,
    onLoadingFinished: controller.handleLoadingFinished,
    onDismissToast: controller.dismissGameToast,
    onOpenMenu: controller.handleOpenMenu,
    onOpenProfile: controller.handleOpenProfile,
    onOpenQuests: controller.handleOpenQuests
  }
}
