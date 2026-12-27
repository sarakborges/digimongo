import type { PlayerProfileMetricGroupProps } from '@/Components/Main/Game/PlayerProfileMetricGroup/PlayerProfileMetricGroup.type'

import '@/Components/Main/Game/PlayerProfileMetricGroup/PlayerProfileMetricGroup.style.css'

export function PlayerProfileMetricGroup({
  title,
  variant = 'summary',
  children
}: PlayerProfileMetricGroupProps) {
  return (
    <section
      className="player-profile-metric-group"
      data-variant={variant}
      aria-label={title}
    >
      <h3 data-slot="title">{title}</h3>
      {children}
    </section>
  )
}
