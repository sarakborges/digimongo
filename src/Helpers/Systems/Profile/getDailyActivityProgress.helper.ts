import type { DailyActivityStreak } from '../../../Types'

function getLocalDateKey(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export function getDailyActivityProgress(
  previous: DailyActivityStreak | undefined,
  now = new Date()
) {
  const today = getLocalDateKey(now)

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
  const isConsecutive = previous?.lastDate === getLocalDateKey(yesterday)
  const days = isConsecutive ? (previous.days % 7) + 1 : 1
  const isSeventhDay = days === 7

  return {
    streak: { lastDate: today, days },
    isFirstToday: true,
    bonusExperience: isSeventhDay ? 2500 : 500,
    bonusDigitalEnergy: isSeventhDay ? 25 : 10
  }
}
