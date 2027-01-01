import { createEmptyPlayerProfileStatistics } from './CreateEmptyPlayerProfileStatistics.Helper'

import type { DigimonAttribute, PlayerProfileStatistics } from '@/Types/Index'

import { DIGIMON_SPECIES } from '@/Constants/Digimon.Constants'

export function readPlayerProfileStatistics(
  storedStatistics?: Partial<PlayerProfileStatistics>
): PlayerProfileStatistics {
  const defaults = createEmptyPlayerProfileStatistics()
  const fieldCaptureCounts =
    storedStatistics?.fieldCaptureCounts ??
    Object.fromEntries(
      (storedStatistics?.fieldsCaught ?? []).map((field) => [field, 1])
    )
  const attributeCaptureCounts = {
    ...((storedStatistics?.attributeCaptureCounts as
      Record<string, number> | undefined) ??
      Object.fromEntries(
        (storedStatistics?.attributesCaught ?? []).map((attribute) => [
          String(attribute) === 'None' ? 'No Attribute' : attribute,
          1
        ])
      ))
  }
  const legacyNoAttributeCount = attributeCaptureCounts.None ?? 0
  delete attributeCaptureCounts.None

  if (legacyNoAttributeCount > 0) {
    attributeCaptureCounts['No Attribute'] =
      (attributeCaptureCounts['No Attribute'] ?? 0) + legacyNoAttributeCount
  }

  const hasCapturedSpeciesWithoutAttribute = (
    storedStatistics?.speciesCaught ?? []
  ).some(
    (speciesId) => DIGIMON_SPECIES[speciesId]?.attribute === 'No Attribute'
  )
  const storedAttributesCaught: DigimonAttribute[] = (
    storedStatistics?.attributesCaught ?? []
  ).map((attribute) =>
    String(attribute) === 'None' ? 'No Attribute' : attribute
  )
  const attributesCaught: DigimonAttribute[] =
    hasCapturedSpeciesWithoutAttribute
      ? [
          ...new Set<DigimonAttribute>([
            ...storedAttributesCaught,
            'No Attribute'
          ])
        ]
      : storedAttributesCaught

  if (hasCapturedSpeciesWithoutAttribute) {
    attributeCaptureCounts['No Attribute'] = Math.max(
      1,
      attributeCaptureCounts['No Attribute'] ?? 0
    )
  }

  return {
    ...defaults,
    ...storedStatistics,
    attributesCaught,
    fieldCaptureCounts,
    attributeCaptureCounts: attributeCaptureCounts as Partial<
      Record<DigimonAttribute, number>
    >
  }
}
