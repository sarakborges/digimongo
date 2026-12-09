import type { PlayerProfileStatistics } from '../../../Types'
import { getTexts } from '../../Language'

export type PlayerProfileCategoryMetricGroup = {
  title: string
  metrics: [string, number][]
}

export function getPlayerProfileCategoryMetrics(
  statistics: PlayerProfileStatistics
): PlayerProfileCategoryMetricGroup[] {
  const fields = Object.entries(statistics.fieldCaptureCounts)
    .sort(([first], [second]) => first.localeCompare(second))
    .map(([field, count]) => [field, count] as [string, number])
  const attributes = Object.entries(statistics.attributeCaptureCounts)
    .filter((entry): entry is [string, number] => typeof entry[1] === 'number')
    .sort(([first], [second]) => first.localeCompare(second))
    .map(
      ([attribute, count]) =>
        [
          attribute === 'None'
            ? getTexts('GAME_PLAYER_PROFILE_NO_ATTRIBUTE_METRIC_LABEL')
            : attribute,
          count
        ] as [string, number]
    )

  return [
    {
      title: getTexts('GAME_PLAYER_PROFILE_FIELDS_METRICS_TITLE'),
      metrics: fields
    },
    {
      title: getTexts('GAME_PLAYER_PROFILE_ATTRIBUTES_METRICS_TITLE'),
      metrics: attributes
    }
  ].filter((group) => group.metrics.length > 0)
}
