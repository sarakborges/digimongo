import { GameScreenBottomControl } from '@/Components/Main/Game/GameScreenBottomControl'
import type { GameScreenBackButtonProps } from '@/Components/Main/Game/GameScreenBackButton/GameScreenBackButton.type'
import { FaXmark } from 'react-icons/fa6'

export function GameScreenBackButton({
  ariaLabel,
  title = ariaLabel,
  onClick
}: GameScreenBackButtonProps) {
  return (
    <GameScreenBottomControl
      icon={<FaXmark aria-hidden="true" />}
      ariaLabel={ariaLabel}
      title={title}
      onClick={onClick}
    />
  )
}
