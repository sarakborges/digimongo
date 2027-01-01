import { createEmptyPlayerProfileStatistics } from '@/Helpers/Systems/Profile/CreateEmptyPlayerProfileStatistics.Helper'
import { isPlayerProfile } from '@/Helpers/Systems/Profile/IsPlayerProfile.Helper'
import { normalizeDailyActivityStreak } from '@/Helpers/Systems/Profile/NormalizeDailyActivityStreak.Helper'
import type { StoredPlayerProfile } from '@/Helpers/Systems/Profile/StoredPlayerProfile.Type'
import { isRecord } from '@/Helpers/Validation/IsRecord.Helper'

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
