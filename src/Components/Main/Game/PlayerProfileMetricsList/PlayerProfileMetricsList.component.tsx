import type { FC } from 'react'

import type { PlayerProfileMetricsListProps } from './PlayerProfileMetricsList.type'
import { FaCircleQuestion } from 'react-icons/fa6'

import { getTextLocale } from '../../../../Helpers/Language'
import { getPlayerProfileMetricGroups } from '../../../../Helpers/Systems/Profile/getPlayerProfileMetricGroups.helper'

import './PlayerProfileMetricsList.style.css'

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
        <section
          key={group.title}
          aria-label={group.title}
          data-slot="metric-group"
        >
          <h3 data-slot="group-title">{group.title}</h3>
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
        </section>
      ))}
      {categoryGroups.map((group) => (
        <section
          key={group.title}
          aria-label={group.title}
          data-slot="category-group"
        >
          <h3 data-slot="group-title">{group.title}</h3>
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
        </section>
      ))}
    </div>
  )
}
