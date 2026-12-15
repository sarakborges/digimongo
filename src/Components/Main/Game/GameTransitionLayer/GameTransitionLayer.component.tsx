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
      />
      {levelUpLevel !== null && (
        <LevelUpModal level={levelUpLevel} onClose={onCloseLevelUp} />
      )}
    </div>
  )
}
