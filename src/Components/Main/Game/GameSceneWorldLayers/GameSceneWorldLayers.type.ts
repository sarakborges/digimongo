import type { useGameNavigation } from '@/Helpers/Systems/Navigation/useGameNavigation.hook'
import type { useGamePlayerSession } from '@/Helpers/Systems/Game/useGamePlayerSession.hook'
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

type WorldNotifications = Pick<
  ReturnType<typeof useGamePlayerSession>['notifications'],
  'gameToasts' | 'dismissGameToast'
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
  handleJoystickInput: ReturnType<
    typeof useGameWorldSession
  >['map']['handleJoystickInput']
  capture: WorldCapture
  notifications: WorldNotifications
  onNavigate: ReturnType<typeof useGameNavigation>['transitionTo']
  isMapActive: boolean
}
