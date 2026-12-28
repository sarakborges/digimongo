import patternCatalog from '../../GameData/Catalogs/patterns.json'
import type { DigimonPattern, DigimonSpecies } from '../../Types'

const patterns = patternCatalog as DigimonPattern[]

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
