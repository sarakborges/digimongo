import type { FC } from 'react'

import { PlayerProfileMetricGroup } from '@/Components/Main/Game/PlayerProfileMetricGroup'
import type { PlayerProfileMetricsListProps } from '@/Components/Main/Game/PlayerProfileMetricsList/PlayerProfileMetricsList.type'
import { FaCircleQuestion } from 'react-icons/fa6'

import { getTextLocale } from '@/Helpers/Language'
import { getPlayerProfileMetricGroups } from '@/Helpers/Systems/Profile/getPlayerProfileMetricGroups.helper'

import '@/Components/Main/Game/PlayerProfileMetricsList/PlayerProfileMetricsList.style.css'

export const PlayerProfileMetricsList: FC<PlayerProfileMetricsListProps> = ({
  codeFragments,
  digitalEnergy,
  discoveredPatternsCount,
  experience,
  statistics
}) => {
  const numberFormatter = new Intl.NumberFormat(getTextLocale())
  const { metricGroups, categoryGroups } = getPlayerProfileMetricGroups({
    codeFragments,
    digitalEnergy,
    discoveredPatternsCount,
    experience,
    statistics
  })

  return (
    <div className="player-profile-metrics-list">
      {metricGroups.map((group) => (
        <PlayerProfileMetricGroup key={group.title} title={group.title}>
          <dl data-slot="metric-summary">
            {group.metrics.map(([label, value]) => (
              <div key={label} data-slot="metric-row">
                <dt data-slot="metric-label">{label}</dt>
                <dd data-slot="metric-value">
                  {numberFormatter.format(value)}
                </dd>
              </div>
            ))}
          </dl>
        </PlayerProfileMetricGroup>
      ))}
      {categoryGroups.map((group) => (
        <PlayerProfileMetricGroup
          key={group.title}
          title={group.title}
          variant="categories"
        >
          <dl data-slot="category-grid">
            {group.metrics.map((metric) => (
              <div key={metric.label} data-slot="category-item">
                <dt data-slot="category-icon">
                  {metric.imagePath ? (
                    <img
                      src={metric.imagePath}
                      alt={metric.label}
                      data-slot="category-artwork"
                    />
                  ) : (
                    <FaCircleQuestion
                      role="img"
                      aria-label={metric.label}
                      data-slot="category-artwork"
                    />
                  )}
                </dt>
                <dd data-slot="category-value">
                  {numberFormatter.format(metric.value)}
                </dd>
              </div>
            ))}
          </dl>
        </PlayerProfileMetricGroup>
      ))}
    </div>
  )
}
