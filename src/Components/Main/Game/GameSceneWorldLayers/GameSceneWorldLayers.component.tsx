import { DIGIMON_SPECIES } from '@/Constants/Digimon.constants'
import { usePlayerProfile } from '@/Helpers/Systems/Profile'

import { CaptureScreen } from '@/Components/Main/Game/CaptureScreen'
import { CaptureSuccessScreen } from '@/Components/Main/Game/CaptureSuccessScreen'
import { DungeonScreen } from '@/Components/Main/Game/DungeonScreen'
import type { GameSceneWorldLayersProps } from '@/Components/Main/Game/GameSceneWorldLayers/GameSceneWorldLayers.type'
import { PointOfInterestScreen } from '@/Components/Main/Game/PointOfInterestScreen'
import { getGameWorldOverlayProps } from '@/Components/Main/Game/GameSceneWorldLayers/getGameWorldOverlayProps.helper'
import { GameWorldOverlay } from '@/Components/Main/Game/GameWorldOverlay'

export function GameSceneWorldLayers({
  controller
}: GameSceneWorldLayersProps) {
  const { profile, markDungeonIntroductionSeen } = usePlayerProfile()
  const pointOfInterest = controller.selectedPointOfInterest
  const point = pointOfInterest
    ? {
        ...pointOfInterest,
        cooldownUntil: profile?.pointOfInterestCooldowns?.[pointOfInterest.id]
      }
    : null
  const dungeon = controller.selectedDungeon
  const encounter = controller.selectedEncounter
  const encounterSpecies = encounter
    ? DIGIMON_SPECIES[encounter.speciesId]
    : undefined
  const capturedSpecies = controller.capturedSpecies ?? undefined

  return (
    <>
      <GameWorldOverlay {...getGameWorldOverlayProps(controller)} />

      {point && (
        <PointOfInterestScreen
          point={point}
          isSaving={controller.isCollectingReward}
          onCollectReward={controller.handleCollectPointOfInterestReward}
          onClose={controller.handleClosePointOfInterest}
        />
      )}

      {dungeon && (
        <DungeonScreen
          point={dungeon}
          showIntroduction={!profile?.seenPages.includes('dungeon')}
          onDismissIntroduction={markDungeonIntroductionSeen}
          onClose={controller.handleCloseDungeon}
        />
      )}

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
