import type { useGameCaptureFlow } from '@/Helpers/Systems/Capture/Index'
import type { useGameWorld } from '@/Helpers/Systems/World/Index'

type GameWorldState = {
  map: Pick<ReturnType<typeof useGameWorld>, 'handleJoystickInput'>
  capture: Pick<
    ReturnType<typeof useGameCaptureFlow>,
    | 'pendingSpeciesId'
    | 'lastCaptureRewards'
    | 'captureSaveError'
    | 'retryCaptureSave'
    | 'isSavingCapture'
    | 'handleCaptureSuccess'
    | 'handleCaptureFlee'
    | 'handleCaptureExit'
    | 'handleCaptureSuccessAction'
    | 'captureFlashVisible'
    | 'handleCaptureFlashEnd'
  >
}

export type GamePlayLayersProps = {
  world: GameWorldState
  isMapActive: boolean
}
