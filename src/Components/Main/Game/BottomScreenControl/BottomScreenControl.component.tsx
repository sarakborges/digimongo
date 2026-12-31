import { Button } from '@/DesignSystem/Button'

import '@/Components/Main/Game/BottomScreenControl/BottomScreenControl.style.css'
import type { BottomScreenControlProps } from '@/Components/Main/Game/BottomScreenControl/BottomScreenControl.type'

export function BottomScreenControl({
  icon,
  ariaLabel,
  title = ariaLabel,
  onClick
}: BottomScreenControlProps) {
  return (
    <div className="bottom-screen-control">
      <Button
        type="button"
        size="control"
        aria-label={ariaLabel}
        title={title}
        onClick={onClick}
      >
        {icon}
      </Button>
    </div>
  )
}
