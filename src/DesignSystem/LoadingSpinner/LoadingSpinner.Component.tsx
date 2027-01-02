import type { LoadingSpinnerProps } from './LoadingSpinner.Type'

import './LoadingSpinner.Style.css'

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
