import type { ReactNode } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import type { GameScreenBottomControlProps } from './GameScreenBottomControl.type'

import './GameScreenBottomControl.style.css'

export function GameScreenBottomControl({
  icon,
  ariaLabel,
  title = ariaLabel,
  onClick
}: GameScreenBottomControlProps) {
  return (
    <div className="game-screen-bottom-control">
      <Button
        type="button"
        size="control"
        aria-label={ariaLabel}
        title={title}
        onClick={onClick}
      >
        {icon}
      </Button>
    </div>
  )
}
