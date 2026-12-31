import type { PlayerDailyStreaks } from '../../../Types'
import { isRecord } from '../../Validation/isRecord.helper'
import { isDailyActivityStreak } from './IsDailyActivityStreak.Helper'

export function isPlayerDailyStreaks(
  value: unknown
): value is PlayerDailyStreaks {
  if (!isRecord(value)) return false

  return (
    isDailyActivityStreak(value.captures) &&
    isDailyActivityStreak(value.accessPoints)
  )
}
