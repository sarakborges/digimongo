import type { PlayerProfile } from '../../../Types'
import { getTexts } from '../../Language'
import {
  type PlayerProfileCategoryMetricGroup,
  getPlayerProfileCategoryMetrics
} from './getPlayerProfileCategoryMetrics.helper'

export type PlayerProfileMetricGroup = {
  title: string
  metrics: [string, number][]
}

export type PlayerProfileMetricGroups = {
  metricGroups: PlayerProfileMetricGroup[]
  categoryGroups: PlayerProfileCategoryMetricGroup[]
}

export function getPlayerProfileMetricGroups(
  profile: PlayerProfile
): PlayerProfileMetricGroups {
  const statistics = profile.statistics
  const collectionMetrics: [string, number][] = [
    [
      getTexts('GAME_PLAYER_PROFILE_TOTAL_DIGIMONS_CAUGHT'),
      statistics.totalDigimonsCaught
    ],
    [
      getTexts('GAME_PLAYER_PROFILE_SPECIES_CAUGHT'),
      statistics.speciesCaught.length
    ],
    [
      getTexts('GAME_PLAYER_PROFILE_DIGITAMAS_HATCHED'),
      statistics.digitamasHatched
    ],
    [getTexts('GAME_PLAYER_PROFILE_DIGITAMAS_FOUND'), statistics.digitamasFound]
  ]

  return {
    metricGroups: [
      {
        title: getTexts('GAME_PLAYER_PROFILE_METRICS_RESOURCES'),
        metrics: [
          [
            getTexts('GAME_PLAYER_PROFILE_TOTAL_EXPERIENCE_LABEL'),
            profile.experience
          ],
          [
            getTexts('GAME_PLAYER_PROFILE_TOTAL_DIGITAL_ENERGY_LABEL'),
            profile.digitalEnergy
          ],
          [
            getTexts('GAME_PLAYER_PROFILE_TOTAL_CODE_FRAGMENTS_LABEL'),
            profile.codeFragments
          ]
        ]
      },
      {
        title: getTexts('GAME_PLAYER_PROFILE_METRICS_RESEARCH'),
        metrics: [
          [
            getTexts('GAME_PLAYER_PROFILE_DISCOVERED_PATTERNS'),
            profile.discoveredPatterns.length
          ],
          [
            getTexts('GAME_PLAYER_PROFILE_DIGIMONS_COMPOSED'),
            statistics.digimonsComposed
          ]
        ]
      },
      {
        title: getTexts('GAME_PLAYER_PROFILE_METRICS_COLLECTION'),
        metrics: collectionMetrics
      }
    ],
    categoryGroups: getPlayerProfileCategoryMetrics(statistics)
  }
}
