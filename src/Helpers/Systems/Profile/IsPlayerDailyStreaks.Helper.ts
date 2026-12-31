import type { PlayerDailyStreaks } from '../../../Types'
import { isRecord } from '../../Validation/isRecord.helper'
import { isDailyActivityStreak } from './isDailyActivityStreak.helper'

export function isPlayerDailyStreaks(
  value: unknown
): value is PlayerDailyStreaks {
  if (!isRecord(value)) return false

  return (
    isDailyActivityStreak(value.captures) &&
    isDailyActivityStreak(value.accessPoints)
  )
}
