import type { useGameWorldSession } from '@/Helpers/Systems/Game/UseGameWorldSession.Hook'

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

export type SceneWorldLayersProps = {
  capture: WorldCapture
}
