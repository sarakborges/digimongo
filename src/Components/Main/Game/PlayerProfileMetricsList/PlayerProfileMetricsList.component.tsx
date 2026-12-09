import type { FC } from 'react'
import { FaCircleQuestion } from 'react-icons/fa6'

import type { PlayerProfileStatistics } from '../../../../Types'

import { getTextLocale } from '../../../../Helpers/Language'
import { getPlayerProfileMetricGroups } from '../../../../Helpers/Systems/Profile/getPlayerProfileMetricGroups.helper'

import './PlayerProfileMetricsList.style.css'

type PlayerProfileMetricsListProps = {
  digitalEnergy: number
  codeFragments: number
  discoveredPatternsCount: number
  experience: number
  statistics: PlayerProfileStatistics
}

export const PlayerProfileMetricsList: FC<PlayerProfileMetricsListProps> = ({
  digitalEnergy,
  codeFragments,
  discoveredPatternsCount,
  experience,
  statistics
}) => {
  const numberFormatter = new Intl.NumberFormat(getTextLocale())
  const { metricGroups, categoryGroups } = getPlayerProfileMetricGroups({
    digitalEnergy,
    codeFragments,
    discoveredPatternsCount,
    experience,
    statistics
  })

  return (
    <div className="player-profile-metrics-list">
      {metricGroups.map((group) => (
        <section key={group.title} aria-label={group.title}>
          <h3>{group.title}</h3>
          <dl className="player-profile-metrics-list-summary">
            {group.metrics.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{numberFormatter.format(value)}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
      {categoryGroups.map((group) => (
        <section
          className="player-profile-metrics-list-category"
          key={group.title}
          aria-label={group.title}
        >
          <h3>{group.title}</h3>
          <dl className="player-profile-metrics-list-category-grid">
            {group.metrics.map((metric) => (
              <div key={metric.label}>
                <dt>
                  {metric.imagePath ? (
                    <img src={metric.imagePath} alt={metric.label} />
                  ) : (
                    <FaCircleQuestion
                      role="img"
                      aria-label={metric.label}
                    />
                  )}
                </dt>
                <dd>{numberFormatter.format(metric.value)}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  )
}
