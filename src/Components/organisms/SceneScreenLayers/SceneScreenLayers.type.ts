import type { useGameWorldSession } from '@/Helpers/Systems/Game/UseGameWorldSession.Hook'

type ScreenCapture = Pick<
  ReturnType<typeof useGameWorldSession>['capture'],
  'captureFlashVisible' | 'isSavingCapture' | 'handleCaptureFlashEnd'
>

export type SceneScreenLayersProps = {
  capture: ScreenCapture
}
