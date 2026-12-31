import type { useGameWorldSession } from '@/Helpers/Systems/Game/useGameWorldSession.hook'

type ScreenCapture = Pick<
  ReturnType<typeof useGameWorldSession>['capture'],
  'captureFlashVisible' | 'isSavingCapture' | 'handleCaptureFlashEnd'
>

export type SceneScreenLayersProps = {
  capture: ScreenCapture
  onLogout: () => void
}
