import type { PlayerDailyStreaks } from './DailyActivityStreak.Type'
import type { DigimonCollectionSort } from './DigimonCollectionSort.Type'
import type { PlayerProfileStatistics } from './PlayerProfileStatistics.Type'

export type PlayerProfile = {
  name: string
  experience: number
  digitalEnergy: number
  availableGifts: number
  speciesCodes: Record<string, number>
  fieldCodes?: Record<string, number>
  attributeCodes?: Record<string, number>
  codeFragments: number
  discoveredPatterns: string[]
  statistics: PlayerProfileStatistics
  seenPages: string[]
  pointOfInterestCooldowns?: Record<string, number>
  dailyStreaks?: PlayerDailyStreaks
  digimonCollectionSort?: DigimonCollectionSort
}
