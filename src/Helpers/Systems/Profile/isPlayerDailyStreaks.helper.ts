import type { PlayerDailyStreaks } from '../../../Types'
import { isRecord } from '../../Validation/isRecord.helper'

function isDailyStreak(value: unknown): boolean {
  if (!isRecord(value)) return false

  return (
    typeof value.lastDate === 'string' &&
    typeof value.days === 'number' &&
    Number.isSafeInteger(value.days) &&
    value.days >= 0
  )
}

export function isPlayerDailyStreaks(
  value: unknown
): value is PlayerDailyStreaks {
  if (!isRecord(value)) return false

  return isDailyStreak(value.captures) && isDailyStreak(value.accessPoints)
}
