import type {
  PlayerDailyStreaks,
  PlayerProfileStatistics
} from '../../../../Types'

export type PlayerProfileMeTabProps = {
  name: string
  experience: number
  digitalEnergy: number
  codeFragments: number
  discoveredPatternsCount: number
  statistics: PlayerProfileStatistics
  dailyStreaks: PlayerDailyStreaks
  onRenamePlayerName: (name: string) => boolean | Promise<boolean>
}
