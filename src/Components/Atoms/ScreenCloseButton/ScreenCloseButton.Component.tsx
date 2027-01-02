import { FaXmark } from 'react-icons/fa6'

import { Button } from '@/DesignSystem/Button/Index'

import '@/Components/Atoms/ScreenCloseButton/ScreenCloseButton.Style.css'
import type { ScreenCloseButtonProps } from '@/Components/Atoms/ScreenCloseButton/ScreenCloseButton.Type'

export function ScreenCloseButton({
  ariaLabel,
  title = ariaLabel,
  onClick
}: ScreenCloseButtonProps) {
  return (
    <div className="screen-close-button">
      <Button
        type="button"
        iconOnly
        aria-label={ariaLabel}
        title={title}
        onClick={onClick}
      >
        <FaXmark aria-hidden="true" />
      </Button>
    </div>
  )
}
