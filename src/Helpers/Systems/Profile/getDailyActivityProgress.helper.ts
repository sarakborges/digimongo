import type { DailyActivityStreak } from '../../../Types'
import { getLocalActivityDateKey } from './getLocalActivityDateKey.helper'

export function getDailyActivityProgress(
  previous: DailyActivityStreak | undefined,
  now = new Date()
) {
  const today = getLocalActivityDateKey(now)

  if (previous?.lastDate === today) {
    return {
      streak: previous,
      isFirstToday: false,
      bonusExperience: 0,
      bonusDigitalEnergy: 0
    }
  }

  const yesterday = new Date(now)
  yesterday.setDate(yesterday.getDate() - 1)
  const isConsecutive =
    previous?.lastDate === getLocalActivityDateKey(yesterday)
  const days = isConsecutive ? (previous.days % 7) + 1 : 1
  const isSeventhDay = days === 7

  return {
    streak: { lastDate: today, days },
    isFirstToday: true,
    bonusExperience: isSeventhDay ? 2500 : 500,
    bonusDigitalEnergy: isSeventhDay ? 25 : 10
  }
}
