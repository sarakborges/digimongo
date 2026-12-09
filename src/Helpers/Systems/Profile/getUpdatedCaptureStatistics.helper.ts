import type { DigimonAttribute, PlayerProfileStatistics } from '../../../Types'

export function getUpdatedCaptureStatistics(
  statistics: PlayerProfileStatistics,
  speciesId: string,
  fields: string[],
  attribute: DigimonAttribute
): PlayerProfileStatistics {
  const normalizedFields = [...new Set(fields.filter((field) => field.trim()))]
  const fieldCaptureCounts = { ...statistics.fieldCaptureCounts }
  const attributeCaptureCounts = { ...statistics.attributeCaptureCounts }

  normalizedFields.forEach((field) => {
    fieldCaptureCounts[field] = (fieldCaptureCounts[field] ?? 0) + 1
  })

  if (attribute !== 'None') {
    attributeCaptureCounts[attribute] =
      (attributeCaptureCounts[attribute] ?? 0) + 1
  }

  return {
    ...statistics,
    totalDigimonsCaught: statistics.totalDigimonsCaught + 1,
    speciesCaught: [...new Set([...statistics.speciesCaught, speciesId])],
    fieldsCaught: [
      ...new Set([...statistics.fieldsCaught, ...normalizedFields])
    ],
    attributesCaught:
      attribute === 'None'
        ? statistics.attributesCaught
        : [...new Set([...statistics.attributesCaught, attribute])],
    fieldCaptureCounts,
    attributeCaptureCounts
  }
}
