import { Onboarding } from '../../Onboarding'
import { GameSceneScreenLayers } from '../GameSceneScreenLayers'
import { GameSceneWorldLayers } from '../GameSceneWorldLayers'
import { LoadingScreen } from '../LoadingScreen'

import { getTexts } from '../../../../Helpers/Language'
import type { useGameController } from '../../../../Helpers/Systems/Game'

import './GameScene.style.css'

type GameSceneProps = {
  controller: ReturnType<typeof useGameController>
  onLogout: () => void
}

export function GameScene({ controller, onLogout }: GameSceneProps) {
  const {
    profile,
    position,
    mapContainerRef,
    isMapActive,
    saveProfile,
    renamePlayerName,
    playerSessionReady,
    playerSessionError,
    locationReady,
    locationError,
    retryLocation,
    mapReady,
    pointsOfInterestReady,
    loadingFinished,
    handleLoadingFinished
  } = controller
  const isLoading =
    !playerSessionReady ||
    !locationReady ||
    !mapReady ||
    !pointsOfInterestReady ||
    !loadingFinished

  return (
    <main className="game">
      {position && (
        <div
          ref={mapContainerRef}
          className={`game-map ${isMapActive ? 'game-map-visible' : ''}`}
          aria-label={getTexts('GAME_PLAYER_MAP_LABEL')}
        />
      )}

      <div className="game-canvas">
        {playerSessionError ? (
          <div className="game-session-error" role="alert">
            <h1>{getTexts('GAME_PLAYER_SESSION_ERROR_TITLE')}</h1>
            <p>{getTexts('GAME_PLAYER_SESSION_ERROR_DESCRIPTION')}</p>
          </div>
        ) : isLoading ? (
          <LoadingScreen
            error={locationError}
            locationReady={locationReady}
            playerSessionReady={playerSessionReady}
            mapReady={mapReady}
            pointsOfInterestReady={pointsOfInterestReady}
            onRetry={retryLocation}
            onFinished={handleLoadingFinished}
          />
        ) : !profile?.name?.trim() ? (
          <Onboarding
            onProfileCreated={async (name) => {
              if (profile) {
                if (!(await renamePlayerName(name))) {
                  throw new Error('Could not save the player name.')
                }
                return
              }

              await saveProfile(name)
            }}
          />
        ) : (
          <>
            <GameSceneWorldLayers controller={{ ...controller, profile }} />
            <GameSceneScreenLayers
              controller={{ ...controller, profile }}
              onLogout={onLogout}
            />
          </>
        )}
      </div>
    </main>
  )
}
