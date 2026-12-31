import { getTexts } from '@/Helpers/Language'

import '@/Components/templates/GameScene/GameScene.style.css'
import type { GameSceneProps } from '@/Components/templates/GameScene/GameScene.type'
import { GameSceneScreenLayers } from '@/Components/Main/Game/GameSceneScreenLayers'
import { GameSceneWorldLayers } from '@/Components/Main/Game/GameSceneWorldLayers'
import { LevelUpModal } from '@/Components/Main/Game/LevelUpModal'
import { GameWorldOverlay } from '@/Components/Main/Game/GameWorldOverlay'
import { LoadingScreen } from '@/Components/Main/Game/LoadingScreen'
import { Onboarding } from '@/Components/pages/Onboarding'

export function GameScene({ controller, onLogout }: GameSceneProps) {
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
              <GameWorldOverlay
                isMapActive={isMapActive}
                toasts={player.notifications.gameToasts}
                onJoystickInput={world.map.handleJoystickInput}
                onDismissToast={player.notifications.dismissGameToast}
                onNavigate={controller.navigation.transitionTo}
              />
              <GameSceneWorldLayers
                interactions={world.interactions}
                capture={world.capture}
              />
              <GameSceneScreenLayers
                navigation={controller.navigation}
                collection={player.collection}
                capture={world.capture}
                onLogout={onLogout}
              />
              {isMapActive && player.notifications.levelUpLevel !== null && (
                <LevelUpModal
                  level={player.notifications.levelUpLevel}
                  onClose={player.notifications.dismissLevelUp}
                />
              )}
            </>
          )}
        </div>
      </div>
    </main>
  )
}
