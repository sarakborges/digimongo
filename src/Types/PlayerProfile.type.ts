import type { DigimonCollectionSort } from './DigimonCollectionSort.type'

export type PlayerProfile = {
  name: string
  digitalEnergy: number
  speciesCodes: Record<string, number>
  digimonCollectionSort?: DigimonCollectionSort
}
