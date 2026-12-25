import { ScreenTransition } from '../../../Global/ScreenTransition'
import { GameRequestOverlay } from '../GameRequestOverlay'
import { LevelUpModal } from '../LevelUpModal'

import type { GameTransitionLayerProps } from './GameTransitionLayer.type'

import './GameTransitionLayer.style.css'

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
