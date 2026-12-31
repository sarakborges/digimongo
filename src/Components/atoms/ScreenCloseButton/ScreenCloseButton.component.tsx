import { FaXmark } from 'react-icons/fa6'

import { Button } from '@/DesignSystem/Button'
import type { ScreenCloseButtonProps } from '@/Components/atoms/ScreenCloseButton/ScreenCloseButton.type'
import '@/Components/atoms/ScreenCloseButton/ScreenCloseButton.style.css'

export function ScreenCloseButton({
  ariaLabel,
  title = ariaLabel,
  onClick
}: ScreenCloseButtonProps) {
  return (
    <div className="screen-close-button">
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
