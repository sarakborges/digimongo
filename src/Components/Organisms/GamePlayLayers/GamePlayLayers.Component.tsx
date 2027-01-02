import type { GamePlayLayersProps } from './GamePlayLayers.Type'
import { useWorldInteractionStore } from '@/Stores/WorldInteraction.Store'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.Constants'

import { LevelUpModal } from '@/Components/Organisms/LevelUpModal/Index'
import { RequestOverlay } from '@/Components/Organisms/RequestOverlay/Index'
import { SceneScreenLayers } from '@/Components/Organisms/SceneScreenLayers/Index'
import { SceneWorldLayers } from '@/Components/Organisms/SceneWorldLayers/Index'
import { WorldOverlay } from '@/Components/Organisms/WorldOverlay/Index'
import { CaptureScreen } from '@/Components/Pages/CaptureScreen/Index'
import { CaptureSuccessScreen } from '@/Components/Pages/CaptureSuccessScreen/Index'

import { CaptureFlash } from '@/Components/Atoms/CaptureFlash/Index'

export function GamePlayLayers({ world, isMapActive }: GamePlayLayersProps) {
  const encounter = useWorldInteractionStore((state) => state.selectedEncounter)
  const selectedSpecies = encounter
    ? DIGIMON_SPECIES[encounter.speciesId]
    : null
  const capturedSpecies = world.capture.pendingSpeciesId
    ? DIGIMON_SPECIES[world.capture.pendingSpeciesId]
    : null

  return (
    <>
      <WorldOverlay
        isMapActive={isMapActive}
        onJoystickInput={world.map.handleJoystickInput}
      />
      <SceneWorldLayers />
      {encounter && selectedSpecies && (
        <CaptureScreen
          encounter={encounter}
          species={selectedSpecies}
          onSuccess={world.capture.handleCaptureSuccess}
          onFlee={world.capture.handleCaptureFlee}
          onExit={world.capture.handleCaptureExit}
        />
      )}
      {capturedSpecies && !world.capture.isSavingCapture && (
        <CaptureSuccessScreen
          species={capturedSpecies}
          rewards={world.capture.lastCaptureRewards}
          saveError={world.capture.captureSaveError}
          onRetry={world.capture.retryCaptureSave}
          onAction={world.capture.handleCaptureSuccessAction}
        />
      )}
      {world.capture.captureFlashVisible && (
        <CaptureFlash
          onAnimationEnd={world.capture.handleCaptureFlashEnd}
        />
      )}
      <SceneScreenLayers />
      <RequestOverlay forceVisible={world.capture.isSavingCapture} />
      {isMapActive && <LevelUpModal />}
    </>
  )
}
