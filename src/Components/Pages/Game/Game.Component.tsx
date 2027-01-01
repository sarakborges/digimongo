import { DIGIMON_SPECIES } from '@/Constants/Digimon.Constants'
import { getTexts } from '@/Helpers/Language/Index'
import { useGameController } from '@/Helpers/Systems/Game/Index'
import { useWorldInteractionStore } from '@/Stores/WorldInteraction.Store'

import { LevelUpModal } from '@/Components/Organisms/LevelUpModal/Index'
import { LoadingScreen } from '@/Components/Organisms/LoadingScreen/Index'
import { RequestOverlay } from '@/Components/Organisms/RequestOverlay/Index'
import {
  SceneScreenLayers
} from '@/Components/Organisms/SceneScreenLayers/Index'
import { SceneWorldLayers } from '@/Components/Organisms/SceneWorldLayers/Index'
import { WorldOverlay } from '@/Components/Organisms/WorldOverlay/Index'
import { CaptureScreen } from '@/Components/Pages/CaptureScreen/Index'
import {
  CaptureSuccessScreen
} from '@/Components/Pages/CaptureSuccessScreen/Index'
import { Onboarding } from '@/Components/Pages/Onboarding/Index'

import './Game.Style.css'

export function Game() {
  const controller = useGameController()
  const {
    location,
    cloudSession,
    player,
    world,
    loadingFinished,
    handleLoadingFinished,
    isMapActive
  } = controller
  const { profile, saveProfile, renamePlayerName } = player.profile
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
  const isLoading = !isReady || !loadingFinished

  return (
    <main className="game">
      {position && (
        <div
          ref={mapContainerRef}
          className="game-map"
          data-visible={isMapActive}
          aria-label={getTexts('GAME_PLAYER_MAP_LABEL')}
        />
      )}

      <div className="game-canvas">
        <div className="game-canvas-layer">
          {cloudSession.hasError ? (
            <div className="game-session-error" role="alert">
              <h1 data-slot="title">
                {getTexts('GAME_PLAYER_SESSION_ERROR_TITLE')}
              </h1>
              <p data-slot="description">
                {getTexts('GAME_PLAYER_SESSION_ERROR_DESCRIPTION')}
              </p>
            </div>
          ) : isLoading ? (
            <LoadingScreen
              error={error}
              isReady={isReady}
              onRetry={retryLocation}
              onFinished={handleLoadingFinished}
            />
          ) : !profile?.name?.trim() ? (
            <Onboarding
              onProfileCreated={async (name) => {
                if (profile) {
                  if (!(await renamePlayerName(name))) {
                    throw new Error(
                      getTexts('GAME_PLAYER_PROFILE_NAME_SAVE_ERROR')
                    )
                  }
                  return
                }

                await saveProfile(name)
              }}
            />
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
                  onAction={(action) =>
                    action === 'view-digimon'
                      ? world.capture.handleViewCapturedDigimon()
                      : world.capture.handleSuccessReturn()
                  }
                />
              )}
              {world.capture.captureFlashVisible && (
                <div
                  className="game-capture-transition"
                  aria-hidden="true"
                  onAnimationEnd={world.capture.handleCaptureFlashEnd}
                />
              )}
              <SceneScreenLayers />
              <RequestOverlay forceVisible={world.capture.isSavingCapture} />
              {isMapActive && <LevelUpModal />}
            </>
          )}
        </div>
      </div>
    </main>
  )
}
