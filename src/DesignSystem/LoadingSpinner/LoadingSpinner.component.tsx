import type { LoadingSpinnerProps } from '@/DesignSystem/LoadingSpinner/LoadingSpinner.type'

import '@/DesignSystem/LoadingSpinner/LoadingSpinner.style.css'

export function LoadingSpinner({
  size = 'small',
  speed = 'fast'
}: LoadingSpinnerProps) {
  return (
    <span
      className="loading-spinner"
      data-size={size}
      data-speed={speed}
      aria-hidden="true"
    />
  )
}
