import type { DailyActivityStreak } from '../../../Types'
import { isRecord } from '../../Validation/isRecord.helper'
import { getPlayerDateKey } from './getPlayerDateKey.helper'
import { getPreviousPlayerDateKey } from './getPreviousPlayerDateKey.helper'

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

  if (
    lastDate === today ||
    lastDate === getPreviousPlayerDateKey(today)
  ) {
    return { lastDate, days }
  }

  return { lastDate: '', days: 0 }
}
