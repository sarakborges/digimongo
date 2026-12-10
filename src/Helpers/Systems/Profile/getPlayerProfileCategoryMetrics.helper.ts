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

const digimonAttributes: DigimonAttribute[] = [
  'Data',
  'Vaccine',
  'Virus',
  'Free',
  'Variable',
  'Unknown',
  'None'
]

export function getPlayerProfileCategoryMetrics(
  statistics: PlayerProfileStatistics
): PlayerProfileCategoryMetricGroup[] {
  const fields = Object.entries(fieldImagePaths)
    .sort(([first], [second]) => first.localeCompare(second))
    .map(([field, imagePath]) => ({
      label: field,
      value: statistics.fieldCaptureCounts[field] ?? 0,
      imagePath
    }))
  const attributes = digimonAttributes.map((attribute) => {
    const presentation = getDigimonAttributePresentation(attribute)

    return {
      label:
        attribute === 'None'
          ? getTexts('GAME_PLAYER_PROFILE_NO_ATTRIBUTE_METRIC_LABEL')
          : presentation.attribute,
      value: statistics.attributeCaptureCounts[attribute] ?? 0,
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
  ]
}
