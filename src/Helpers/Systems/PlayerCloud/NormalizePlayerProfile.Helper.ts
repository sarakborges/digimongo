import { isRecord } from '../../Validation/isRecord.helper'
import { createEmptyPlayerProfileStatistics } from '../Profile/CreateEmptyPlayerProfileStatistics.Helper'
import type { StoredPlayerProfile } from '../Profile/StoredPlayerProfile.Type'
import { isPlayerProfile } from '../Profile/IsPlayerProfile.Helper'
import { normalizeDailyActivityStreak } from '../Profile/NormalizeDailyActivityStreak.Helper'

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
