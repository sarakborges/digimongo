import { Button } from '../../../../DesignSystem/Button'
import type { GameIconButtonProps } from './GameIconButton.type'

import './GameIconButton.style.css'

export function GameIconButton({
  icon,
  ariaLabel,
  title = ariaLabel,
  onClick,
  placement,
  stopPropagation = false
}: GameIconButtonProps) {
  return (
    <Button
      type="button"
      size="control"
      className="game-icon-button"
      data-placement={placement}
      aria-label={ariaLabel}
      title={title}
      onClick={(event) => {
        if (stopPropagation) event.stopPropagation()
        onClick()
      }}
    >
      {icon}
    </Button>
  )
}
