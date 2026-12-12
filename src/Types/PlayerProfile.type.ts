import type { DailyActivityStreak } from './DailyActivityStreak.type'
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
  seenPages: string[]
  pointOfInterestCooldowns?: Record<string, number>
  dailyStreaks?: {
    captures: DailyActivityStreak
    accessPoints: DailyActivityStreak
  }
  digimonCollectionSort?: DigimonCollectionSort
}
