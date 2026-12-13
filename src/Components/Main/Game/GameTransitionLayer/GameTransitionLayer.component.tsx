import { ScreenTransition } from '../../../Global/ScreenTransition'
import { LevelUpModal } from '../LevelUpModal'

import './GameTransitionLayer.style.css'

type GameTransitionLayerProps = {
  captureFlashVisible: boolean
  screenTransitionKey: number
  levelUpLevel: number | null
  onCaptureFlashEnd: () => void
  onTransitionEnd: (transitionKey: number) => void
  onCloseLevelUp: () => void
}

export function GameTransitionLayer({
  captureFlashVisible,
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
      {levelUpLevel !== null && (
        <LevelUpModal level={levelUpLevel} onClose={onCloseLevelUp} />
      )}
    </div>
  )
}
