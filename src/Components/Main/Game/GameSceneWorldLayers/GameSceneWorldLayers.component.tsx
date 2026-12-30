import { DIGIMON_SPECIES } from '@/Constants/Digimon.constants'

import { usePlayerProfile } from '@/Helpers/Systems/Profile'

import { CaptureScreen } from '@/Components/Main/Game/CaptureScreen'
import { CaptureSuccessScreen } from '@/Components/Main/Game/CaptureSuccessScreen'
import { DungeonScreen } from '@/Components/Main/Game/DungeonScreen'
import { GameWorldOverlay } from '@/Components/Main/Game/GameWorldOverlay'
import type { GameSceneWorldLayersProps } from '@/Components/Main/Game/GameSceneWorldLayers/GameSceneWorldLayers.type'
import { PointOfInterestScreen } from '@/Components/Main/Game/PointOfInterestScreen'

export function GameSceneWorldLayers({
  interactions,
  handleJoystickInput,
  capture,
  notifications,
  onNavigate,
  isMapActive
}: GameSceneWorldLayersProps) {
  const { profile, markDungeonIntroductionSeen } = usePlayerProfile()
  const pointOfInterest = interactions.selectedPointOfInterest
  const point = pointOfInterest
    ? {
        ...pointOfInterest,
        cooldownUntil: profile?.pointOfInterestCooldowns?.[pointOfInterest.id]
      }
    : null
  const dungeon = interactions.selectedDungeon
  const encounter = interactions.selectedEncounter
  const selectedSpecies = encounter
    ? DIGIMON_SPECIES[encounter.speciesId]
    : null
  const capturedSpeciesId =
    capture.lastCapturedDigimon?.speciesId ?? capture.pendingSpeciesId
  const capturedSpecies = capturedSpeciesId
    ? DIGIMON_SPECIES[capturedSpeciesId]
    : null

  return (
    <>
      <GameWorldOverlay
        isMapActive={isMapActive}
        toasts={notifications.gameToasts}
        onJoystickInput={handleJoystickInput}
        onDismissToast={notifications.dismissGameToast}
        onNavigate={onNavigate}
      />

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
