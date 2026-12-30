import type { useGameNavigation } from '@/Helpers/Systems/Navigation/useGameNavigation.hook'
import type { useGamePlayerSession } from '@/Helpers/Systems/Game/useGamePlayerSession.hook'
import type { useGameWorldSession } from '@/Helpers/Systems/Game/useGameWorldSession.hook'

type ScreenNavigation = Pick<
  ReturnType<typeof useGameNavigation>,
  | 'activeGameScreen'
  | 'screenTransitionKey'
  | 'completeTransition'
  | 'transitionTo'
  | 'handleBackToMenu'
  | 'returnFromDetails'
>

type ScreenCollection = Pick<
  ReturnType<typeof useGamePlayerSession>['collection'],
  | 'selectedDigimon'
  | 'previousDigimon'
  | 'nextDigimon'
  | 'handleVisibleIdsChange'
  | 'handleOpenFromCollection'
  | 'handleNavigate'
  | 'handleTrain'
  | 'handleEvolve'
  | 'handleRename'
  | 'handleDecompose'
>

type ScreenNotifications = Pick<
  ReturnType<typeof useGamePlayerSession>['notifications'],
  'levelUpLevel' | 'dismissLevelUp' | 'notifyGameEvent'
>

type ScreenCapture = Pick<
  ReturnType<typeof useGameWorldSession>['capture'],
  'captureFlashVisible' | 'isSavingCapture' | 'handleCaptureFlashEnd'
>

export type GameSceneScreenLayersProps = {
  navigation: ScreenNavigation
  collection: ScreenCollection
  notifications: ScreenNotifications
  capture: ScreenCapture
  isMapActive: boolean
  onLogout: () => void
}
