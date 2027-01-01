import type { ScreenCloseButtonProps } from './ScreenCloseButton.Type'
import { FaXmark } from 'react-icons/fa6'

import { Button } from '@/DesignSystem/Button/Index'

import './ScreenCloseButton.Style.css'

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
