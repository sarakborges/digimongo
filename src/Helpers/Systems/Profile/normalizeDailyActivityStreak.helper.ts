import type { DailyActivityStreak } from '../../../Types'

function getLocalDateKey(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export function normalizeDailyActivityStreak(
  value: unknown,
  now = new Date()
): DailyActivityStreak {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return { lastDate: '', days: 0 }
  }

  const streak = value as Record<string, unknown>
  const lastDate = typeof streak.lastDate === 'string' ? streak.lastDate : ''
  const days =
    Number.isSafeInteger(streak.days) && Number(streak.days) >= 0
      ? Number(streak.days)
      : 0
  const today = getLocalDateKey(now)
  const yesterday = new Date(now)
  yesterday.setDate(yesterday.getDate() - 1)

  if (lastDate === today || lastDate === getLocalDateKey(yesterday)) {
    return { lastDate, days }
  }

  return { lastDate: '', days: 0 }
}
