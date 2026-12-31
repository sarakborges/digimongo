import { FaXmark } from 'react-icons/fa6'

import { BottomScreenControl } from '@/Components/Main/Game/BottomScreenControl'
import type { ScreenCloseButtonProps } from '@/Components/Main/Game/ScreenCloseButton/ScreenCloseButton.type'

export function ScreenCloseButton({
  ariaLabel,
  title = ariaLabel,
  onClick
}: ScreenCloseButtonProps) {
  return (
    <BottomScreenControl
      icon={<FaXmark aria-hidden="true" />}
      ariaLabel={ariaLabel}
      title={title}
      onClick={onClick}
    />
  )
}
