import { useWorldInteractionStore } from '@/Stores/WorldInteraction.Store'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.Constants'

import { getTexts } from '@/Helpers/Language/Index'
import { useGameController } from '@/Helpers/Systems/Game/Index'

import { CaptureFlash } from '@/Components/Atoms/CaptureFlash/Index'
import { GameMapSurface } from '@/Components/Atoms/GameMapSurface/Index'
import { LevelUpModal } from '@/Components/Organisms/LevelUpModal/Index'
import { GameStartupLayer } from '@/Components/Organisms/GameStartupLayer/Index'
import { RequestOverlay } from '@/Components/Organisms/RequestOverlay/Index'
import { SceneScreenLayers } from '@/Components/Organisms/SceneScreenLayers/Index'
import { SceneWorldLayers } from '@/Components/Organisms/SceneWorldLayers/Index'
import { WorldOverlay } from '@/Components/Organisms/WorldOverlay/Index'
import { CaptureScreen } from '@/Components/Pages/CaptureScreen/Index'
import { CaptureSuccessScreen } from '@/Components/Pages/CaptureSuccessScreen/Index'
import { Onboarding } from '@/Components/Pages/Onboarding/Index'

import './Game.Style.css'

export function Game() {
  const controller = useGameController()
  const {
    location,
    cloudSession,
    profile,
    world,
    loadingFinished,
    handleLoadingFinished,
    handleProfileCreated,
    isMapActive
  } = controller
  const { position, error, retryLocation } = location
  const { mapContainerRef, mapReady, pointsOfInterestReady } = world.map
  const encounter = useWorldInteractionStore((state) => state.selectedEncounter)
  const selectedSpecies = encounter
    ? DIGIMON_SPECIES[encounter.speciesId]
    : null
  const capturedSpecies = world.capture.pendingSpeciesId
    ? DIGIMON_SPECIES[world.capture.pendingSpeciesId]
    : null
  const isReady =
    position !== null &&
    cloudSession.isReady &&
    mapReady &&
    pointsOfInterestReady
  const startupStatus = cloudSession.hasError
    ? 'session-error'
    : !isReady
      ? 'loading'
      : loadingFinished
        ? 'complete'
        : 'transitioning'

  return (
    <main className="game">
      {position && (
        <GameMapSurface
          containerRef={mapContainerRef}
          isVisible={isMapActive}
          label={getTexts('GAME_PLAYER_MAP_LABEL')}
        />
      )}

      <div className="game-canvas">
        <div className="game-canvas-layer">
          <GameStartupLayer
            status={startupStatus}
            locationError={error || null}
            onRetry={retryLocation}
            onFinished={handleLoadingFinished}
          />
          {startupStatus === 'complete' &&
            (!profile?.name?.trim() ? (
              <Onboarding onProfileCreated={handleProfileCreated} />
            ) : (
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
            ))}
        </div>
      </div>
    </main>
  )
}
