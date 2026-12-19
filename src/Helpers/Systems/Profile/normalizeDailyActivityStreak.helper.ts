import type { DailyActivityStreak } from '../../../Types'

const PLAYER_TIME_ZONE = 'America/Sao_Paulo'

function getDateKey(date: Date): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: PLAYER_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(date)
  const values = Object.fromEntries(
    parts.map((part) => [part.type, part.value])
  )

  return `${values.year}-${values.month}-${values.day}`
}

function getPreviousDateKey(dateKey: string): string {
  const [year, month, day] = dateKey.split('-').map(Number)
  const previous = new Date(Date.UTC(year, month - 1, day) - 86400000)

  return [
    previous.getUTCFullYear(),
    String(previous.getUTCMonth() + 1).padStart(2, '0'),
    String(previous.getUTCDate()).padStart(2, '0')
  ].join('-')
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
  const today = getDateKey(now)

  if (lastDate === today || lastDate === getPreviousDateKey(today)) {
    return { lastDate, days }
  }

  return { lastDate: '', days: 0 }
}
