import { Onboarding } from '../../Onboarding'
import { GameSceneScreenLayers } from '../GameSceneScreenLayers'
import { GameSceneWorldLayers } from '../GameSceneWorldLayers'

import { getTexts } from '../../../../Helpers/Language'
import type { useGameController } from '../../../../Helpers/Systems/Game'

import './GameScene.style.css'

type GameSceneProps = {
  controller: ReturnType<typeof useGameController>
  gameStageScale: number
  onLogout: () => void
}

export function GameScene({
  controller,
  gameStageScale,
  onLogout
}: GameSceneProps) {
  const {
    profile,
    position,
    mapContainerRef,
    isMapActive,
    saveProfile,
    renamePlayerName,
    playerSessionReady,
    playerSessionError
  } = controller

  return (
    <main className="game">
      <div
        className="game-stage"
        style={{
          transform: `translate(-50%, -50%) scale(${gameStageScale})`
        }}
      >
        {profile && position && (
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
          ) : !playerSessionReady ? null : !profile?.name?.trim() ? (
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
              startAtName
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
      </div>
    </main>
  )
}
