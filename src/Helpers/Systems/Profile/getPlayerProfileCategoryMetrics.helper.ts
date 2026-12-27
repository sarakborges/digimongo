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
  'Dark Area': '/fields/da.png',
  "Dragon's Roar": '/fields/dr.png',
  'Deep Savers': '/fields/ds.png',
  'Jungle Troopers': '/fields/jt.png',
  'Metal Empire': '/fields/me.png',
  'Nightmare Soldiers': '/fields/nso.png',
  'Nature Spirits': '/fields/nsp.png',
  'Virus Busters': '/fields/vb.png',
  'Wind Guardians': '/fields/wg.png'
}

const digimonAttributes: DigimonAttribute[] = [
  'Data',
  'Virus',
  'Vaccine',
  'No Attribute'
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
      label: presentation.attribute,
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
