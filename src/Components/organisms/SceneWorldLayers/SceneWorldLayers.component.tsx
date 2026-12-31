import { DIGIMON_SPECIES } from '@/Constants/Digimon.constants'

import { usePlayerProfile } from '@/Helpers/Systems/Profile'

import { useWorldInteractionStore } from '@/stores/worldInteraction.store'

import { CaptureScreen } from '@/Components/pages/CaptureScreen'
import { CaptureSuccessScreen } from '@/Components/pages/CaptureSuccessScreen'
import { DungeonScreen } from '@/Components/pages/DungeonScreen'
import type { SceneWorldLayersProps } from '@/Components/organisms/SceneWorldLayers/SceneWorldLayers.type'
import { PointOfInterestScreen } from '@/Components/pages/PointOfInterestScreen'

export function SceneWorldLayers({
  capture,
  interactions
}: SceneWorldLayersProps) {
  const { profile, markDungeonIntroductionSeen } = usePlayerProfile()
  const pointOfInterest = useWorldInteractionStore(
    (state) => state.selectedPointOfInterest
  )
  const dungeon = useWorldInteractionStore((state) => state.selectedDungeon)
  const encounter = useWorldInteractionStore((state) => state.selectedEncounter)
  const point = pointOfInterest
    ? {
        ...pointOfInterest,
        cooldownUntil: profile?.pointOfInterestCooldowns?.[pointOfInterest.id]
      }
    : null
  const selectedSpecies = encounter
    ? DIGIMON_SPECIES[encounter.speciesId]
    : null
  const capturedSpecies = capture.pendingSpeciesId
    ? DIGIMON_SPECIES[capture.pendingSpeciesId]
    : null

  return (
    <>
      {point && (
        <PointOfInterestScreen
          point={point}
          isSaving={interactions.isCollectingReward}
          onCollectReward={interactions.handleCollectPointOfInterestReward}
          onClose={interactions.handleClosePointOfInterest}
        />
      )}

      {dungeon && (
        <DungeonScreen
          point={dungeon}
          showIntroduction={!profile?.seenPages.includes('dungeon')}
          onDismissIntroduction={markDungeonIntroductionSeen}
          onClose={interactions.handleCloseDungeon}
        />
      )}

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
