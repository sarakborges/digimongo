import type { FC } from 'react'

import { CaptureScreen } from '../CaptureScreen'
import { CaptureSuccessScreen } from '../CaptureSuccessScreen'

import type { GameCaptureLayerProps } from './GameCaptureLayer.type'

export const GameCaptureLayer: FC<GameCaptureLayerProps> = ({
  encounter,
  encounterSpecies,
  capturedSpecies,
  rewards,
  isSavingCapture,
  captureSaveError,
  onCaptureSuccess,
  onRetryCaptureSave,
  onCaptureFlee,
  onCaptureExit,
  onViewDigimon,
  onReturnToMap
}) => (
  <>
    {encounter && encounterSpecies && (
      <CaptureScreen
        encounter={encounter}
        species={encounterSpecies}
        onSuccess={onCaptureSuccess}
        onFlee={onCaptureFlee}
        onExit={onCaptureExit}
      />
    )}

    {capturedSpecies && !isSavingCapture && (
      <CaptureSuccessScreen
        species={capturedSpecies}
        rewards={rewards}
        saveError={captureSaveError}
        onRetry={onRetryCaptureSave}
        onViewDigimon={onViewDigimon}
        onReturnToMap={onReturnToMap}
      />
    )}
  </>
)
