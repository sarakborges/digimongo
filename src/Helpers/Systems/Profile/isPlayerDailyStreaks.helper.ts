import type { PlayerDailyStreaks } from '../../../Types'

function isDailyStreak(value: unknown): boolean {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false
  }

  const streak = value as Record<string, unknown>

  return (
    typeof streak.lastDate === 'string' &&
    typeof streak.days === 'number' &&
    Number.isSafeInteger(streak.days) &&
    streak.days >= 0
  )
}

export function isPlayerDailyStreaks(
  value: unknown
): value is PlayerDailyStreaks {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false
  }

  const streaks = value as Record<string, unknown>

  return (
    isDailyStreak(streaks.captures) &&
    isDailyStreak(streaks.accessPoints)
  )
}
