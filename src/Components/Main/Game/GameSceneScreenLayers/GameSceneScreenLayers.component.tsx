import { ScreenTransition } from '@/Components/Global/ScreenTransition'
import { GameRequestOverlay } from '@/Components/Main/Game/GameRequestOverlay'
import { LevelUpModal } from '@/Components/Main/Game/LevelUpModal'
import { DigimonDetailsScreen } from '@/Components/Main/Game/DigimonDetailsScreen'
import { DigimonCollectionScreen } from '@/Components/Main/Game/DigimonCollectionScreen'
import { dispatchDigimonDetailsAction } from '@/Helpers/Systems/DigimonDetails/dispatchDigimonDetailsAction.helper'
import { GameMenuLayer } from '@/Components/Main/Game/GameMenuLayer'
import type { GameSceneScreenLayersProps } from '@/Components/Main/Game/GameSceneScreenLayers/GameSceneScreenLayers.type'
import { getGameMenuLayerProps } from '@/Components/Main/Game/GameSceneScreenLayers/getGameMenuLayerProps.helper'
import '@/Components/Main/Game/GameSceneScreenLayers/GameSceneScreenLayers.style.css'

export function GameSceneScreenLayers({
  controller,
  onLogout
}: GameSceneScreenLayersProps) {
  const {
    captureFlashVisible,
    isSavingCapture,
    handleCaptureFlashEnd,
    screenTransitionKey,
    completeTransition,
    levelUpLevel,
    isMapActive,
    dismissLevelUp
  } = controller

  return (
    <>
      <GameMenuLayer {...getGameMenuLayerProps(controller, onLogout)} />
      {(controller.activeGameScreen === 'collection' || controller.activeGameScreen === 'details') && (
        <DigimonCollectionScreen
          hidden={controller.activeGameScreen === 'details'}
          onBack={controller.handleBackToMenu}
          onSelect={controller.handleOpenFromCollection}
          onVisibleDigimonIdsChange={controller.handleVisibleIdsChange}
        />
      )}
      {controller.activeGameScreen === 'details' && controller.selectedDigimon && (
        <DigimonDetailsScreen
          pages={[
            ...(controller.previousDigimon ? [controller.previousDigimon] : []),
            controller.selectedDigimon,
            ...(controller.nextDigimon ? [controller.nextDigimon] : [])
          ]}
          activeIndex={controller.previousDigimon ? 1 : 0}
          onNavigate={(target) =>
            target === 'back'
              ? controller.returnFromDetails()
              : controller.handleNavigate(target)
          }
          onAction={(action) =>
            dispatchDigimonDetailsAction(
              action,
              controller.handleTrain,
              controller.handleEvolve,
              controller.handleRename,
              controller.handleDecompose
            )
          }
        />
      )}
      {captureFlashVisible && (
        <div
          className="game-capture-transition"
          aria-hidden="true"
          onAnimationEnd={handleCaptureFlashEnd}
        />
      )}
      <ScreenTransition
        transitionKey={screenTransitionKey}
        onTransitionEnd={completeTransition}
      />
      <GameRequestOverlay enabled forceVisible={isSavingCapture} />
      {isMapActive && levelUpLevel !== null && (
        <LevelUpModal level={levelUpLevel} onClose={dismissLevelUp} />
      )}
    </>
  )
}
