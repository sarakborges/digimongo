import type {
  PlayerDailyStreaks,
  PlayerProfileStatistics
} from '../../../../Types'

export type PlayerProfileActivityProps = {
  dailyStreaks: PlayerDailyStreaks
  experience?: number
  digitalEnergy?: number
  codeFragments?: number
  discoveredPatternsCount?: number
  statistics?: PlayerProfileStatistics
  showProgress?: boolean
  showMetrics?: boolean
}
