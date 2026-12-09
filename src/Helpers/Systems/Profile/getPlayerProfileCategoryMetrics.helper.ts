import type { PlayerProfileStatistics } from '../../../Types'
import { getTexts } from '../../Language'

export function getPlayerProfileCategoryMetrics(
  statistics: PlayerProfileStatistics
): [string, number][] {
  const fields = Object.entries(statistics.fieldCaptureCounts)
    .sort(([first], [second]) => first.localeCompare(second))
    .map(
      ([field, count]) =>
        [
          getTexts('GAME_PLAYER_PROFILE_FIELD_METRIC_LABEL', {
            '{{NAME}}': field
          }),
          count
        ] as [string, number]
    )
  const attributes = Object.entries(statistics.attributeCaptureCounts)
    .sort(([first], [second]) => first.localeCompare(second))
    .map(
      ([attribute, count]) =>
        [
          getTexts('GAME_PLAYER_PROFILE_ATTRIBUTE_METRIC_LABEL', {
            '{{NAME}}': attribute
          }),
          count
        ] as [string, number]
    )

  return [...fields, ...attributes]
}
