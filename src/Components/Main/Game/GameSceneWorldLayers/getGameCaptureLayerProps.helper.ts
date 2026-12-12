import type { GameSceneController } from '../GameScene/GameScene.type'

type GameCaptureLayerProps = Parameters<
  typeof import('../GameCaptureLayer').GameCaptureLayer
>[0]

export function getGameCaptureLayerProps(
  controller: GameSceneController
): GameCaptureLayerProps {
  return {
    encounter: controller.selectedEncounter,
    encounterSpecies: controller.selectedSpecies ?? undefined,
    capturedSpecies: controller.capturedSpecies ?? undefined,
    rewards: controller.lastCaptureRewards,
    isSavingCapture: controller.isSavingCapture,
    captureSaveError: controller.captureSaveError,
    onCaptureSuccess: controller.handleCaptureSuccess,
    onRetryCaptureSave: controller.retryCaptureSave,
    onCaptureFlee: controller.handleCaptureFlee,
    onCaptureExit: controller.handleCaptureExit,
    onViewDigimon: controller.handleViewCapturedDigimon,
    onReturnToMap: controller.handleSuccessReturn
  }
}
