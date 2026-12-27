import { ScreenTransition } from '@/Components/Global/ScreenTransition'
import { GameRequestOverlay } from '@/Components/Main/Game/GameRequestOverlay'
import '@/Components/Main/Game/GameTransitionLayer/GameTransitionLayer.style.css'
import type { GameTransitionLayerProps } from '@/Components/Main/Game/GameTransitionLayer/GameTransitionLayer.type'
import { LevelUpModal } from '@/Components/Main/Game/LevelUpModal'

export function GameTransitionLayer({
  captureFlashVisible,
  loadingFinished,
  isSavingCapture,
  screenTransitionKey,
  levelUpLevel,
  onCaptureFlashEnd,
  onTransitionEnd,
  onCloseLevelUp
}: GameTransitionLayerProps) {
  return (
    <>
      {captureFlashVisible && (
        <div
          className="game-capture-transition"
          aria-hidden="true"
          onAnimationEnd={onCaptureFlashEnd}
        />
      )}
      <ScreenTransition
        transitionKey={screenTransitionKey}
        onTransitionEnd={onTransitionEnd}
      />
      <GameRequestOverlay
        enabled={loadingFinished}
        forceVisible={isSavingCapture}
      />
      {levelUpLevel !== null && (
        <LevelUpModal level={levelUpLevel} onClose={onCloseLevelUp} />
      )}
    </>
  )
}
