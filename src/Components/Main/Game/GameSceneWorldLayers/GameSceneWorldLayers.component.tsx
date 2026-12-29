import { DIGIMON_SPECIES } from '@/Constants/Digimon.constants'

import { CaptureScreen } from '@/Components/Main/Game/CaptureScreen'
import { CaptureSuccessScreen } from '@/Components/Main/Game/CaptureSuccessScreen'
import { GamePointLayer } from '@/Components/Main/Game/GamePointLayer'
import type { GameSceneWorldLayersProps } from '@/Components/Main/Game/GameSceneWorldLayers/GameSceneWorldLayers.type'
import { getGamePointLayerProps } from '@/Components/Main/Game/GameSceneWorldLayers/getGamePointLayerProps.helper'
import { getGameWorldOverlayProps } from '@/Components/Main/Game/GameSceneWorldLayers/getGameWorldOverlayProps.helper'
import { GameWorldOverlay } from '@/Components/Main/Game/GameWorldOverlay'

export function GameSceneWorldLayers({
  controller
}: GameSceneWorldLayersProps) {
  const encounter = controller.selectedEncounter
  const encounterSpecies = encounter
    ? DIGIMON_SPECIES[encounter.speciesId]
    : undefined
  const capturedSpecies = controller.capturedSpecies ?? undefined

  return (
    <>
      <GameWorldOverlay {...getGameWorldOverlayProps(controller)} />
      <GamePointLayer {...getGamePointLayerProps(controller)} />

      {encounter && encounterSpecies && (
        <CaptureScreen
          encounter={encounter}
          species={encounterSpecies}
          onSuccess={controller.handleCaptureSuccess}
          onFlee={controller.handleCaptureFlee}
          onExit={controller.handleCaptureExit}
        />
      )}

      {capturedSpecies && !controller.isSavingCapture && (
        <CaptureSuccessScreen
          species={capturedSpecies}
          rewards={controller.lastCaptureRewards}
          saveError={controller.captureSaveError}
          onRetry={controller.retryCaptureSave}
          onAction={(action) =>
            action === 'view-digimon'
              ? controller.handleViewCapturedDigimon()
              : controller.handleSuccessReturn()
          }
        />
      )}
    </>
  )
}
