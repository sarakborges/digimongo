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
    <Button
      type="button"
      size="control"
      data-control="game-screen-back"
      aria-label={ariaLabel}
      title={title}
      onClick={onClick}
    >
      <FaXmark aria-hidden="true" />
    </Button>
  )
}
