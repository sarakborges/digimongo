import patternCatalog from '../../GameData/Catalogs/patterns.json'
import type { DigimonPattern, DigimonSpecies } from '../../Types'

const patterns = patternCatalog as DigimonPattern[]

export function getDigimonEvolutionPatterns(species?: DigimonSpecies) {
  if (!species?.patternIds?.length) return []

  return species.patternIds.flatMap((patternId) => {
    const pattern = patterns.find((item) => item.id === patternId)
    return pattern ? [pattern] : []
  })
}
