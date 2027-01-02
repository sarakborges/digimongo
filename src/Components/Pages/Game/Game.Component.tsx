import { getTexts } from '@/Helpers/Language/Index'
import { useGameController } from '@/Helpers/Systems/Game/Index'

import { GameMapSurface } from '@/Components/Atoms/GameMapSurface/Index'
import { GamePlayLayers } from '@/Components/Organisms/GamePlayLayers/Index'
import { GameStartupLayer } from '@/Components/Organisms/GameStartupLayer/Index'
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
            onRetry={cloudSession.hasError ? cloudSession.retry : retryLocation}
            onFinished={handleLoadingFinished}
          />
          {startupStatus === 'complete' &&
            (!profile?.name?.trim() ? (
              <Onboarding onProfileCreated={handleProfileCreated} />
            ) : (
              <GamePlayLayers world={world} isMapActive={isMapActive} />
            ))}
        </div>
      </div>
    </main>
  )
}
