import '@/Components/molecules/PlayerProfileMetricGroup/PlayerProfileMetricGroup.style.css'
import type { PlayerProfileMetricGroupProps } from '@/Components/molecules/PlayerProfileMetricGroup/PlayerProfileMetricGroup.type'

export function PlayerProfileMetricGroup({
  title,
  children
}: PlayerProfileMetricGroupProps) {
  return (
    <section className="player-profile-metric-group" aria-label={title}>
      <h3 data-slot="title">{title}</h3>
      {children}
    </section>
  )
}
