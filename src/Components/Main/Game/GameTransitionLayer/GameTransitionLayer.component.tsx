import { ScreenTransition } from '../../../Global/ScreenTransition'
import { GameRequestOverlay } from '../GameRequestOverlay'
import { LevelUpModal } from '../LevelUpModal'

import './GameTransitionLayer.style.css'

type GameTransitionLayerProps = {
  captureFlashVisible: boolean
  loadingFinished: boolean
  isSavingCapture: boolean
  screenTransitionKey: number
  levelUpLevel: number | null
  suppressRequestOverlay: boolean
  onCaptureFlashEnd: () => void
  onTransitionEnd: (transitionKey: number) => void
  onCloseLevelUp: () => void
}

export function GameTransitionLayer({
  captureFlashVisible,
  loadingFinished,
  isSavingCapture,
  screenTransitionKey,
  levelUpLevel,
  suppressRequestOverlay,
  onCaptureFlashEnd,
  onTransitionEnd,
  onCloseLevelUp
}: GameTransitionLayerProps) {
  return (
    <div className="game-transition-layer">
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
        suppressed={suppressRequestOverlay}
      />
      {levelUpLevel !== null && (
        <LevelUpModal level={levelUpLevel} onClose={onCloseLevelUp} />
      )}
    </div>
  )
}
