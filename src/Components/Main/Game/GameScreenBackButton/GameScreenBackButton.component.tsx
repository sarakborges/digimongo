import { GameIconButton } from '../GameIconButton'
import type { GameScreenBackButtonProps } from './GameScreenBackButton.type'
import { FaXmark } from 'react-icons/fa6'

export function GameScreenBackButton({
  ariaLabel,
  title = ariaLabel,
  onClick
}: GameScreenBackButtonProps) {
  return (
    <GameIconButton
      icon={<FaXmark aria-hidden="true" />}
      ariaLabel={ariaLabel}
      title={title}
      placement="inline"
      onClick={onClick}
    />
  )
}
