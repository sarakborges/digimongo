import type { DigimonAttribute, PlayerProfileStatistics } from '../../../Types'
import { getDigimonAttributePresentation } from '../../Digimon/getDigimonAttributePresentation.helper'
import { getTexts } from '../../Language'

export type PlayerProfileCategoryMetric = {
  label: string
  value: number
  imagePath?: string
}

export type PlayerProfileCategoryMetricGroup = {
  title: string
  metrics: PlayerProfileCategoryMetric[]
}

const fieldImagePaths: Record<string, string> = {
  'Dark Area': '/fields/da.webp',
  "Dragon's Roar": '/fields/dr.webp',
  'Deep Savers': '/fields/ds.webp',
  'Jungle Troopers': '/fields/jt.webp',
  'Metal Empire': '/fields/me.webp',
  'Nightmare Soldiers': '/fields/nso.webp',
  'Nature Spirits': '/fields/nsp.webp',
  'Virus Busters': '/fields/vb.webp',
  'Wind Guardians': '/fields/wg.webp'
}

export function getPlayerProfileCategoryMetrics(
  statistics: PlayerProfileStatistics
): PlayerProfileCategoryMetricGroup[] {
  const fields = Object.entries(statistics.fieldCaptureCounts)
    .sort(([first], [second]) => first.localeCompare(second))
    .map(([field, value]) => ({
      label: field,
      value,
      imagePath: fieldImagePaths[field]
    }))
  const attributes = Object.entries(statistics.attributeCaptureCounts)
    .filter((entry): entry is [string, number] => typeof entry[1] === 'number')
    .sort(([first], [second]) => first.localeCompare(second))
    .map(([attribute, value]) => {
      const presentation = getDigimonAttributePresentation(
        attribute as DigimonAttribute
      )

      return {
        label:
          attribute === 'None'
            ? getTexts('GAME_PLAYER_PROFILE_NO_ATTRIBUTE_METRIC_LABEL')
            : presentation.attribute,
        value,
        imagePath: presentation.attributeImage
      }
    })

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
