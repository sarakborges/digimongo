import type { ProgressBarProps } from '@/DesignSystem/ProgressBar/ProgressBar.Type'

import '@/DesignSystem/ProgressBar/ProgressBar.Style.css'

export function ProgressBar({
  label,
  value,
  max,
  progress,
  className
}: ProgressBarProps) {
  const normalizedProgress = Math.min(1, Math.max(0, progress))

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
