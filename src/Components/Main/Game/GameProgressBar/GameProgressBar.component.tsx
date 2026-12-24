import type { GameProgressBarProps } from './GameProgressBar.type'

import './GameProgressBar.style.css'

export function GameProgressBar({
  value,
  max,
  ariaLabel,
  variant
}: GameProgressBarProps) {
  const maximum = Math.max(max, 1)
  const current = Math.min(Math.max(value, 0), maximum)
  const progress = current / maximum

  return (
    <div
      className="game-progress-bar"
      data-variant={variant}
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={maximum}
      aria-valuenow={current}
    >
      <span
        className="game-progress-bar-fill"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  )
}
