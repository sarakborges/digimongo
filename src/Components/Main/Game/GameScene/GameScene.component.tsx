import { Onboarding } from '../../Onboarding'
import { getTexts } from '../../../../Helpers/Language'
import type { GameSceneController } from './GameScene.type'
import type { useGameController } from '../../../../Helpers/Systems/Game'
import { GameSceneScreenLayers } from '../GameSceneScreenLayers'
import { GameSceneWorldLayers } from '../GameSceneWorldLayers'

import './GameScene.style.css'

type GameSceneProps = {
  controller: ReturnType<typeof useGameController>
  gameStageScale: number
}

export function GameScene({ controller, gameStageScale }: GameSceneProps) {
  const { profile, position, mapContainerRef, isMapActive, saveProfile } =
    controller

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
          {!profile ? (
            <Onboarding onProfileCreated={saveProfile} />
          ) : (
            <>
              <GameSceneWorldLayers controller={{ ...controller, profile }} />
              <GameSceneScreenLayers controller={{ ...controller, profile }} />
            </>
          )}
        </div>
      </div>
    </main>
  )
}
