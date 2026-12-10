import type { FC } from 'react'

import type { PlayerProfileStatistics } from '../../../../Types'

import { getTextLocale, getTexts } from '../../../../Helpers/Language'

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
  const metricGroups = [
    {
      title: getTexts('GAME_PLAYER_PROFILE_METRICS_RESOURCES'),
      metrics: [
        [getTexts('GAME_PLAYER_PROFILE_DIGITAL_ENERGY_LABEL'), digitalEnergy],
        [getTexts('GAME_CAPTURE_CODE_FRAGMENTS_LABEL'), codeFragments],
        [getTexts('GAME_PLAYER_PROFILE_EXPERIENCE_VALUE_LABEL'), experience]
      ]
    },
    {
      title: getTexts('GAME_PLAYER_PROFILE_METRICS_RESEARCH'),
      metrics: [
        [
          getTexts('GAME_PLAYER_PROFILE_DISCOVERED_PATTERNS'),
          discoveredPatternsCount
        ],
        [
          getTexts('GAME_PLAYER_PROFILE_DIGIMONS_COMPOSED'),
          statistics.digimonsComposed
        ]
      ]
    },
    {
      title: getTexts('GAME_PLAYER_PROFILE_METRICS_COLLECTION'),
      metrics: [
        [
          getTexts('GAME_PLAYER_PROFILE_TOTAL_DIGIMONS_CAUGHT'),
          statistics.totalDigimonsCaught
        ],
        [
          getTexts('GAME_PLAYER_PROFILE_SPECIES_CAUGHT'),
          statistics.speciesCaught.length
        ],
        [
          getTexts('GAME_PLAYER_PROFILE_FIELDS_CAUGHT'),
          statistics.fieldsCaught.length
        ],
        [
          getTexts('GAME_PLAYER_PROFILE_ATTRIBUTES_CAUGHT'),
          statistics.attributesCaught.length
        ],
        [
          getTexts('GAME_PLAYER_PROFILE_DIGITAMAS_HATCHED'),
          statistics.digitamasHatched
        ],
        [
          getTexts('GAME_PLAYER_PROFILE_DIGITAMAS_FOUND'),
          statistics.digitamasFound
        ]
      ]
    }
  ] as const

  return (
    <div className="player-profile-metrics-list">
      {metricGroups.map((group) => (
        <section key={group.title} aria-label={group.title}>
          <h3>{group.title}</h3>
          <dl>
            {group.metrics.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{numberFormatter.format(value)}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  )
}
