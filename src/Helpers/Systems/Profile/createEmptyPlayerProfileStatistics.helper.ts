import type { PlayerProfileStatistics } from '../../../Types'

export function createEmptyPlayerProfileStatistics(): PlayerProfileStatistics {
  return {
    totalDigimonsCaught: 0,
    speciesCaught: [],
    fieldsCaught: [],
    attributesCaught: [],
    digitamasHatched: 0,
    digitamasFound: 0,
    digimonsComposed: 0
  }
}
