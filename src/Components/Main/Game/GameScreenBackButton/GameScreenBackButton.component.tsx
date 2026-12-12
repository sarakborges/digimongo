import { FaXmark } from 'react-icons/fa6'

import { Button } from '../../../../DesignSystem/Button'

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
      className="game-control-button game-back-button"
      aria-label={ariaLabel}
      title={title}
      onClick={onClick}
    >
      <FaXmark aria-hidden="true" />
    </Button>
  )
}
