import type { SceneWorldLayersProps } from './SceneWorldLayers.Type'
import { useWorldInteractionStore } from '@/Stores/WorldInteraction.Store'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.Constants'

import { CaptureScreen } from '@/Components/Pages/CaptureScreen/Index'
import { CaptureSuccessScreen } from '@/Components/Pages/CaptureSuccessScreen/Index'
import { DungeonScreen } from '@/Components/Pages/DungeonScreen/Index'
import { PointOfInterestScreen } from '@/Components/Pages/PointOfInterestScreen/Index'

export function SceneWorldLayers({ capture }: SceneWorldLayersProps) {
  const encounter = useWorldInteractionStore((state) => state.selectedEncounter)
  const selectedSpecies = encounter
    ? DIGIMON_SPECIES[encounter.speciesId]
    : null
  const capturedSpecies = capture.pendingSpeciesId
    ? DIGIMON_SPECIES[capture.pendingSpeciesId]
    : null

  return (
    <>
      <PointOfInterestScreen />
      <DungeonScreen />

      {encounter && selectedSpecies && (
        <CaptureScreen
          encounter={encounter}
          species={selectedSpecies}
          onSuccess={capture.handleCaptureSuccess}
          onFlee={capture.handleCaptureFlee}
          onExit={capture.handleCaptureExit}
        />
      )}

      {capturedSpecies && !capture.isSavingCapture && (
        <CaptureSuccessScreen
          species={capturedSpecies}
          rewards={capture.lastCaptureRewards}
          saveError={capture.captureSaveError}
          onRetry={capture.retryCaptureSave}
          onAction={(action) =>
            action === 'view-digimon'
              ? capture.handleViewCapturedDigimon()
              : capture.handleSuccessReturn()
          }
        />
      )}
    </>
  )
}
