import type { FC } from 'react'

import type {
  CaptureRewards,
  DigimonEncounter,
  DigimonSpecies
} from '../../../../Types'
import { CaptureScreen } from '../CaptureScreen'
import { CaptureSuccessScreen } from '../CaptureSuccessScreen'

import './GameCaptureLayer.style.css'

type GameCaptureLayerProps = {
  encounter: DigimonEncounter | null
  encounterSpecies?: DigimonSpecies
  capturedSpecies?: DigimonSpecies
  rewards: CaptureRewards
  isSavingCapture: boolean
  captureSaveError: boolean
  onCaptureSuccess: (encounter: DigimonEncounter, noErrors: boolean) => void
  onRetryCaptureSave: () => void
  onCaptureFlee: (encounterId: string) => void
  onCaptureExit: () => void
  onViewDigimon: () => void
  onReturnToMap: () => void
}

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
  <div className="game-capture-layer">
    {encounter && encounterSpecies && (
      <CaptureScreen
        encounter={encounter}
        species={encounterSpecies}
        isSavingCapture={isSavingCapture}
        captureSaveError={captureSaveError}
        onSuccess={onCaptureSuccess}
        onRetryCaptureSave={onRetryCaptureSave}
        onFlee={onCaptureFlee}
        onExit={onCaptureExit}
      />
    )}

    {capturedSpecies && (
      <CaptureSuccessScreen
        species={capturedSpecies}
        rewards={rewards}
        onViewDigimon={onViewDigimon}
        onReturnToMap={onReturnToMap}
      />
    )}
  </div>
)
