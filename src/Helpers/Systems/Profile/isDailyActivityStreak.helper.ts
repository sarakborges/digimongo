import type { DailyActivityStreak } from '../../../Types'
import { isRecord } from '../../Validation/isRecord.helper'

export function isDailyActivityStreak(
  value: unknown
): value is DailyActivityStreak {
  return (
    isRecord(value) &&
    typeof value.lastDate === 'string' &&
    typeof value.days === 'number' &&
    Number.isSafeInteger(value.days) &&
    value.days >= 0
  )
}
