import { dispatchDigimonDetailsAction } from '@/Helpers/Systems/DigimonDetails/dispatchDigimonDetailsAction.helper'

import { ScreenTransition } from '@/Components/templates/ScreenTransition'
import { DigimonCollectionScreen } from '@/Components/Main/Game/DigimonCollectionScreen'
import { DigimonDetailsScreen } from '@/Components/Main/Game/DigimonDetailsScreen'
import { GameMenuLayer } from '@/Components/Main/Game/GameMenuLayer'
import { GameRequestOverlay } from '@/Components/Main/Game/GameRequestOverlay'
import type { SceneScreenLayersProps } from '@/Components/organisms/SceneScreenLayers/SceneScreenLayers.type'
import '@/Components/organisms/SceneScreenLayers/SceneScreenLayers.style.css'

export function SceneScreenLayers({
  navigation,
  collection,
  capture,
  onLogout
}: SceneScreenLayersProps) {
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
    </>
  )
}
