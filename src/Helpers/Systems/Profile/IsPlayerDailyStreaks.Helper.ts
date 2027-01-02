import { isDailyActivityStreak } from './IsDailyActivityStreak.Helper'

import type { PlayerDailyStreaks } from '@/Types/Index'

import { isRecord } from '@/Helpers/Validation/IsRecord.Helper'

export function isPlayerDailyStreaks(
  value: unknown
): value is PlayerDailyStreaks {
  if (!isRecord(value)) return false

  return (
    isDailyActivityStreak(value.captures) &&
    isDailyActivityStreak(value.accessPoints)
  )
}
