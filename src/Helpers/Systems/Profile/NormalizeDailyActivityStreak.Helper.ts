import { getPlayerDateKey } from './GetPlayerDateKey.Helper'
import { getPreviousPlayerDateKey } from './GetPreviousPlayerDateKey.Helper'

import type { DailyActivityStreak } from '@/Types/Index'

import { isRecord } from '@/Helpers/Validation/IsRecord.Helper'

export function normalizeDailyActivityStreak(
  value: unknown,
  now = new Date()
): DailyActivityStreak {
  if (!isRecord(value)) {
    return { lastDate: '', days: 0 }
  }

  const lastDate = typeof value.lastDate === 'string' ? value.lastDate : ''
  const days =
    Number.isSafeInteger(value.days) && Number(value.days) >= 0
      ? Number(value.days)
      : 0
  const today = getPlayerDateKey(now)

  if (lastDate === today || lastDate === getPreviousPlayerDateKey(today)) {
    return { lastDate, days }
  }

  return { lastDate: '', days: 0 }
}
