import { FaXmark } from 'react-icons/fa6'

import { BottomScreenControl } from '@/Components/Main/Game/BottomScreenControl'
import type { GameScreenBackButtonProps } from '@/Components/Main/Game/GameScreenBackButton/GameScreenBackButton.type'

export function GameScreenBackButton({
  ariaLabel,
  title = ariaLabel,
  onClick
}: GameScreenBackButtonProps) {
  return (
    <BottomScreenControl
      icon={<FaXmark aria-hidden="true" />}
      ariaLabel={ariaLabel}
      title={title}
      onClick={onClick}
    />
  )
}
