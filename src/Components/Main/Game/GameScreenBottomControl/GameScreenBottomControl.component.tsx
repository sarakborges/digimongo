import { Button } from '@/DesignSystem/Button'

import '@/Components/Main/Game/GameScreenBottomControl/GameScreenBottomControl.style.css'
import type { GameScreenBottomControlProps } from '@/Components/Main/Game/GameScreenBottomControl/GameScreenBottomControl.type'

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
