import type { useGameCaptureFlow } from '@/Helpers/Systems/Capture/Index'

type WorldCapture = Pick<
  ReturnType<typeof useGameCaptureFlow>,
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

export type SceneWorldLayersProps = {
  capture: WorldCapture
}
