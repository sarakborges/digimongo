import type { useGameWorldSession } from '@/Helpers/Systems/Game/useGameWorldSession.hook'

type WorldCapture = Pick<
  ReturnType<typeof useGameWorldSession>['capture'],
  | 'lastCaptureRewards'
  | 'pendingSpeciesId'
  | 'isSavingCapture'
  | 'captureSaveError'
  | 'retryCaptureSave'
  | 'handleCaptureSuccess'
  | 'handleCaptureFlee'
  | 'handleCaptureExit'
  | 'handleViewCapturedDigimon'
  | 'handleSuccessReturn'
>

type WorldInteractions = Pick<
  ReturnType<typeof useGameWorldSession>['interactions'],
  | 'selectedEncounter'
  | 'selectedPointOfInterest'
  | 'selectedDungeon'
  | 'isCollectingReward'
  | 'handleCollectPointOfInterestReward'
  | 'handleClosePointOfInterest'
  | 'handleCloseDungeon'
>

export type GameSceneWorldLayersProps = {
  interactions: WorldInteractions
  capture: WorldCapture
}
