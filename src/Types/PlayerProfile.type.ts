import type { DigimonCollectionSort } from './DigimonCollectionSort.type'

export type PlayerProfile = {
  name: string
  experience: number
  digitalEnergy: number
  speciesCodes: Record<string, number>
  inventory: Record<string, number>
  pointOfInterestCooldowns?: Record<string, number>
  digimonCollectionSort?: DigimonCollectionSort
}
