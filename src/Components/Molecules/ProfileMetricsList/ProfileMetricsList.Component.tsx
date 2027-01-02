import type { FC } from 'react'

import type { ProfileMetricsListProps } from './ProfileMetricsList.Type'
import { FaCircleQuestion } from 'react-icons/fa6'

import { getTextLocale } from '@/Helpers/Language/Index'
import { getPlayerProfileMetricGroups } from '@/Helpers/Systems/Profile/GetPlayerProfileMetricGroups.Helper'

import './ProfileMetricsList.Style.css'

export const ProfileMetricsList: FC<ProfileMetricsListProps> = ({
  profile
}) => {
  const numberFormatter = new Intl.NumberFormat(getTextLocale())
  const { metricGroups, categoryGroups } = getPlayerProfileMetricGroups(profile)
  const groups = [
    ...metricGroups.map((group) => ({ ...group, type: 'numeric' as const })),
    ...categoryGroups.map((group) => ({ ...group, type: 'category' as const }))
  ]

  return (
    <div className="player-profile-metrics-list">
      {groups.map((group) => (
        <section
          key={group.title}
          data-slot="metric-group"
          aria-label={group.title}
        >
          <h3 data-slot="metric-group-title">{group.title}</h3>
          {group.type === 'numeric' ? (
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
          ) : (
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
          )}
        </section>
      ))}
    </div>
  )
}
