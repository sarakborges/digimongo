import { Button } from '../../../../DesignSystem/Button'
import type { GameScreenBackButtonProps } from './GameScreenBackButton.type'
import { FaXmark } from 'react-icons/fa6'

import './GameScreenBackButton.style.css'

export function GameScreenBackButton({
  ariaLabel,
  title = ariaLabel,
  onClick
}: GameScreenBackButtonProps) {
  return (
    <div className="game-screen-back-button">
      <Button
        type="button"
        size="control"
        aria-label={ariaLabel}
        title={title}
        onClick={onClick}
      >
        <FaXmark aria-hidden="true" />
      </Button>
    </div>
  )
}
