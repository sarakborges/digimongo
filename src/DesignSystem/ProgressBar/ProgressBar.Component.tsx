import type { ProgressBarProps } from './ProgressBar.Type'

import './ProgressBar.Style.css'

export function ProgressBar({
  label,
  value,
  max,
  className
}: ProgressBarProps) {
  const normalizedProgress =
    max > 0
      ? Math.min(1, Math.max(0, value / max))
      : 0

  return (
    <div
      className={className}
      data-slot="progress-bar"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={value}
    >
      <span
        data-slot="progress-fill"
        style={{ transform: `scaleX(${normalizedProgress})` }}
      />
    </div>
  )
}
