import { DIGIMON_PATTERNS } from '@/GameData/Patterns/Index'

import type { DigimonPattern, DigimonSpecies } from '@/Types/Index'

const patterns: DigimonPattern[] = DIGIMON_PATTERNS

export function getDigimonEvolutionPatterns(species?: DigimonSpecies) {
  if (!species) return []

  const referencedPatterns = (species.patternIds ?? []).flatMap((patternId) => {
    const pattern = patterns.find((item) => item.id === patternId)
    return pattern ? [pattern] : []
  })
  const sourcePatterns = patterns.filter(
    (pattern) => pattern.sourceSpeciesId === species.id
  )

  return [
    ...referencedPatterns,
    ...sourcePatterns.filter(
      (pattern) => !referencedPatterns.some((item) => item.id === pattern.id)
    )
  ]
}
