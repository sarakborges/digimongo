import type { FC } from 'react'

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

export const GameTransitionLayer: FC<GameTransitionLayerProps> = ({
  captureFlashVisible,
  screenTransitionKey,
  levelUpLevel,
  onCaptureFlashEnd,
  onTransitionEnd,
  onCloseLevelUp
}) => (
  <div className="game-transition-layer">
    {captureFlashVisible && (
      <div
        className="game-capture-transition"
        aria-hidden="true"
        onAnimationEnd={onCaptureFlashEnd}
      />
    )}

    {screenTransitionKey > 0 && (
      <div
        key={screenTransitionKey}
        className="game-screen-transition"
        aria-hidden="true"
        onAnimationEnd={() => onTransitionEnd(screenTransitionKey)}
      />
    )}

    {levelUpLevel !== null && (
      <LevelUpModal level={levelUpLevel} onClose={onCloseLevelUp} />
    )}
  </div>
)
