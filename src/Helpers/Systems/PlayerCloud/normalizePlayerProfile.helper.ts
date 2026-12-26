import { isRecord } from '../../Validation/isRecord.helper'
import { createEmptyPlayerProfileStatistics } from '../Profile/createEmptyPlayerProfileStatistics.helper'
import type { StoredPlayerProfile } from '../Profile/isPlayerProfile.helper'
import { isPlayerProfile } from '../Profile/isPlayerProfile.helper'
import { normalizeDailyActivityStreak } from '../Profile/normalizeDailyActivityStreak.helper'

export function normalizePlayerProfile(
  value: unknown
): StoredPlayerProfile | null {
  if (!isRecord(value)) return null

  const dailyStreaks = isRecord(value.dailyStreaks) ? value.dailyStreaks : {}
  const storedStatistics = isRecord(value.statistics) ? value.statistics : {}
  const profile = {
    ...value,
    fieldCodes: isRecord(value.fieldCodes) ? value.fieldCodes : {},
    attributeCodes: isRecord(value.attributeCodes) ? value.attributeCodes : {},
    statistics: {
      ...createEmptyPlayerProfileStatistics(),
      ...storedStatistics
    },
    dailyStreaks: {
      captures: normalizeDailyActivityStreak(dailyStreaks.captures),
      accessPoints: normalizeDailyActivityStreak(dailyStreaks.accessPoints)
    }
  }

  return isPlayerProfile(profile) ? profile : null
}
