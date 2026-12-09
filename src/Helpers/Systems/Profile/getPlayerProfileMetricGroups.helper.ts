import type { PlayerProfileStatistics } from '../../../Types'

import { getTexts } from '../../Language'
import { getPlayerProfileCategoryMetrics } from './getPlayerProfileCategoryMetrics.helper'

export type PlayerProfileMetricGroup = {
  title: string
  metrics: [string, number][]
}

type GetPlayerProfileMetricGroupsArgs = {
  digitalEnergy: number
  codeFragments: number
  discoveredPatternsCount: number
  experience: number
  statistics: PlayerProfileStatistics
}

export function getPlayerProfileMetricGroups({
  digitalEnergy,
  codeFragments,
  discoveredPatternsCount,
  experience,
  statistics
}: GetPlayerProfileMetricGroupsArgs): PlayerProfileMetricGroup[] {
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
      getTexts('GAME_PLAYER_PROFILE_FIELDS_CAUGHT'),
      statistics.fieldsCaught.length
    ],
    [
      getTexts('GAME_PLAYER_PROFILE_ATTRIBUTES_CAUGHT'),
      statistics.attributesCaught.length
    ],
    ...getPlayerProfileCategoryMetrics(statistics),
    [
      getTexts('GAME_PLAYER_PROFILE_DIGITAMAS_HATCHED'),
      statistics.digitamasHatched
    ],
    [getTexts('GAME_PLAYER_PROFILE_DIGITAMAS_FOUND'), statistics.digitamasFound]
  ]

  return [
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
      metrics: collectionMetrics
    }
  ]
}
