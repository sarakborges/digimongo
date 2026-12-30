import type { useGameNavigation } from '@/Helpers/Systems/Navigation/useGameNavigation.hook'
import type { useGamePlayerSession } from '@/Helpers/Systems/Game/useGamePlayerSession.hook'
import type { useGameWorldSession } from '@/Helpers/Systems/Game/useGameWorldSession.hook'

type WorldCapture = Pick<
  ReturnType<typeof useGameWorldSession>['capture'],
  | 'lastCaptureRewards'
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

export type GameSceneWorldLayersProps = {
  interactions: ReturnType<typeof useGameWorldSession>['interactions']
  handleJoystickInput: ReturnType<
    typeof useGameWorldSession
  >['map']['handleJoystickInput']
  capture: WorldCapture
  selectedSpecies: ReturnType<typeof useGameWorldSession>['selectedSpecies']
  capturedSpecies: ReturnType<typeof useGameWorldSession>['capturedSpecies']
  notifications: WorldNotifications
  onNavigate: ReturnType<typeof useGameNavigation>['transitionTo']
  isMapActive: boolean
}
