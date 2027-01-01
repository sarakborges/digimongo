import '@/DesignSystem/LoadingSpinner/LoadingSpinner.Style.css'
import type { LoadingSpinnerProps } from '@/DesignSystem/LoadingSpinner/LoadingSpinner.Type'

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
