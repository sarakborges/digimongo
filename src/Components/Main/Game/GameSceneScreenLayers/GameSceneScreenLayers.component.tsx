import { dispatchDigimonDetailsAction } from '@/Helpers/Systems/DigimonDetails/dispatchDigimonDetailsAction.helper'

import { ScreenTransition } from '@/Components/Global/ScreenTransition'
import { DigimonCollectionScreen } from '@/Components/Main/Game/DigimonCollectionScreen'
import { DigimonDetailsScreen } from '@/Components/Main/Game/DigimonDetailsScreen'
import { GameMenuLayer } from '@/Components/Main/Game/GameMenuLayer'
import { GameRequestOverlay } from '@/Components/Main/Game/GameRequestOverlay'
import type { GameSceneScreenLayersProps } from '@/Components/Main/Game/GameSceneScreenLayers/GameSceneScreenLayers.type'
import { LevelUpModal } from '@/Components/Main/Game/LevelUpModal'
import '@/Components/Main/Game/GameSceneScreenLayers/GameSceneScreenLayers.style.css'

export function GameSceneScreenLayers({
  navigation,
  collection,
  notifications,
  capture,
  isMapActive,
  onLogout
}: GameSceneScreenLayersProps) {
  const { activeGameScreen } = navigation
  const menuScreen =
    activeGameScreen === 'menu' ||
    activeGameScreen === 'profile' ||
    activeGameScreen === 'inventory' ||
    activeGameScreen === 'encyclopedia' ||
    activeGameScreen === 'research' ||
    activeGameScreen === 'quests'
      ? activeGameScreen
      : null

  return (
    <>
      <GameMenuLayer
        screen={menuScreen}
        onNavigate={navigation.transitionTo}
        onLogout={onLogout}
        notifyGameEvent={notifications.notifyGameEvent}
      />
      {(activeGameScreen === 'collection' || activeGameScreen === 'details') && (
        <DigimonCollectionScreen
          hidden={activeGameScreen === 'details'}
          onBack={navigation.handleBackToMenu}
          onSelect={collection.handleOpenFromCollection}
          onVisibleDigimonIdsChange={collection.handleVisibleIdsChange}
        />
      )}
      {activeGameScreen === 'details' && collection.selectedDigimon && (
        <DigimonDetailsScreen
          pages={[
            ...(collection.previousDigimon ? [collection.previousDigimon] : []),
            collection.selectedDigimon,
            ...(collection.nextDigimon ? [collection.nextDigimon] : [])
          ]}
          activeIndex={collection.previousDigimon ? 1 : 0}
          onNavigate={(target) =>
            target === 'back'
              ? navigation.returnFromDetails()
              : collection.handleNavigate(target)
          }
          onAction={(action) =>
            dispatchDigimonDetailsAction(
              action,
              collection.handleTrain,
              collection.handleEvolve,
              collection.handleRename,
              collection.handleDecompose
            )
          }
        />
      )}
      {capture.captureFlashVisible && (
        <div
          className="game-capture-transition"
          aria-hidden="true"
          onAnimationEnd={capture.handleCaptureFlashEnd}
        />
      )}
      <ScreenTransition
        transitionKey={navigation.screenTransitionKey}
        onTransitionEnd={navigation.completeTransition}
      />
      <GameRequestOverlay forceVisible={capture.isSavingCapture} />
      {isMapActive && notifications.levelUpLevel !== null && (
        <LevelUpModal
          level={notifications.levelUpLevel}
          onClose={notifications.dismissLevelUp}
        />
      )}
    </>
  )
}
