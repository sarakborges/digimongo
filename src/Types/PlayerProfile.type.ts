import type { DigimonCollectionSort } from './DigimonCollectionSort.type'

export type PlayerProfile = {
  name: string
  experience: number
  digitalEnergy: number
  speciesCodes: Record<string, number>
  codeFragments: number
  pointOfInterestCooldowns?: Record<string, number>
  digimonCollectionSort?: DigimonCollectionSort
}
