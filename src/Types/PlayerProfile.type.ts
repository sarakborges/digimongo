import type { DigimonCollectionSort } from './DigimonCollectionSort.type'
import type { PlayerProfileStatistics } from './PlayerProfileStatistics.type'

export type PlayerProfile = {
  name: string
  experience: number
  digitalEnergy: number
  speciesCodes: Record<string, number>
  codeFragments: number
  discoveredPatterns: string[]
  statistics: PlayerProfileStatistics
  hasSeenPoiIntroduction: boolean
  hasSeenDungeonIntroduction: boolean
  pointOfInterestCooldowns?: Record<string, number>
  digimonCollectionSort?: DigimonCollectionSort
}
