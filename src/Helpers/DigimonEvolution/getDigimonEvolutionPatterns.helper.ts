import { DIGIMON_PATTERNS } from '../../GameData/Catalogs/patterns'
import type { DigimonSpecies } from '../../Types'

export function getDigimonEvolutionPatterns(species?: DigimonSpecies) {
  if (!species) return []

  const referencedPatterns = (species.patternIds ?? []).flatMap((patternId) => {
    const pattern = DIGIMON_PATTERNS.find((item) => item.id === patternId)
    return pattern ? [pattern] : []
  })
  const sourcePatterns = DIGIMON_PATTERNS.filter(
    (pattern) => pattern.sourceSpeciesId === species.id
  )

  return [
    ...referencedPatterns,
    ...sourcePatterns.filter(
      (pattern) => !referencedPatterns.some((item) => item.id === pattern.id)
    )
  ]
}
