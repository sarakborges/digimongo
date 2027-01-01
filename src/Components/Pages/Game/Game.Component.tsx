import { getTexts } from '@/Helpers/Language/Index'
import { useGameController } from '@/Helpers/Systems/Game/Index'

import { LevelUpModal } from '@/Components/Organisms/LevelUpModal/Index'
import { LoadingScreen } from '@/Components/Organisms/LoadingScreen/Index'
import { RequestOverlay } from '@/Components/Organisms/RequestOverlay/Index'
import { SceneScreenLayers } from '@/Components/Organisms/SceneScreenLayers/Index'
import { SceneWorldLayers } from '@/Components/Organisms/SceneWorldLayers/Index'
import { WorldOverlay } from '@/Components/Organisms/WorldOverlay/Index'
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
              <SceneWorldLayers capture={world.capture} />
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
