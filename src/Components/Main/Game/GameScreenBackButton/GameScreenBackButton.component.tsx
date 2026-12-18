import { Button } from '../../../../DesignSystem/Button'
import { FaXmark } from 'react-icons/fa6'

type GameScreenBackButtonProps = {
  ariaLabel: string
  title?: string
  onClick: () => void
}

export function GameScreenBackButton({
  ariaLabel,
  title = ariaLabel,
  onClick
}: GameScreenBackButtonProps) {
  return (
    <Button
      type="button"
      size="control"
      className="game-back-button"
      aria-label={ariaLabel}
      title={title}
      onClick={onClick}
    >
      <FaXmark aria-hidden="true" />
    </Button>
  )
}
