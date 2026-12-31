import type { useGamePlayerSession } from '@/Helpers/Systems/Game/useGamePlayerSession.hook'
import type { useGameWorldSession } from '@/Helpers/Systems/Game/useGameWorldSession.hook'

type ScreenCollection = Pick<
  ReturnType<typeof useGamePlayerSession>['collection'],
  | 'selectedDigimon'
  | 'previousDigimon'
  | 'nextDigimon'
  | 'handleOpenFromCollection'
  | 'handleNavigate'
  | 'handleTrain'
  | 'handleEvolve'
  | 'handleRename'
  | 'handleDecompose'
>

type ScreenCapture = Pick<
  ReturnType<typeof useGameWorldSession>['capture'],
  'captureFlashVisible' | 'isSavingCapture' | 'handleCaptureFlashEnd'
>

export type SceneScreenLayersProps = {
  collection: ScreenCollection
  capture: ScreenCapture
  onLogout: () => void
}
