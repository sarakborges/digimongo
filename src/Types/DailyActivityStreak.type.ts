export type DailyActivityStreak = {
  lastDate: string
  days: number
}

export type PlayerDailyStreaks = {
  captures: DailyActivityStreak
  accessPoints: DailyActivityStreak
}
