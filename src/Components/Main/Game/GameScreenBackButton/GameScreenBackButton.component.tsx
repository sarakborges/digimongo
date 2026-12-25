import { Button } from '../../../../DesignSystem/Button'
import { FaXmark } from 'react-icons/fa6'
import type { GameScreenBackButtonProps } from './GameScreenBackButton.type'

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
