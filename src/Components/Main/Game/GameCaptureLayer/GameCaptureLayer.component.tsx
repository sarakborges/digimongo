import type { FC } from 'react'

import { CaptureScreen } from '@/Components/Main/Game/CaptureScreen'
import { CaptureSuccessScreen } from '@/Components/Main/Game/CaptureSuccessScreen'
import type { GameCaptureLayerProps } from '@/Components/Main/Game/GameCaptureLayer/GameCaptureLayer.type'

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
