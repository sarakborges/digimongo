import type { PlayerProfile } from '../../../Types'
import { isPlayerProfileStatistics } from './isPlayerProfileStatistics.helper'

type StoredPlayerProfile = Omit<
  PlayerProfile,
  'experience' | 'digitalEnergy' | 'speciesCodes' | 'codeFragments' | 'statistics'
> &
  Partial<
    Pick<
      PlayerProfile,
      'experience' | 'digitalEnergy' | 'speciesCodes' | 'codeFragments' | 'statistics'
    >
  >

function isCountRecord(value: unknown): value is Record<string, number> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false
  }

  return Object.entries(value).every(
    ([key, count]) =>
      key.trim().length > 0 &&
      typeof count === 'number' &&
      Number.isSafeInteger(count) &&
      count >= 0
  )
}

function isTimestampRecord(value: unknown): value is Record<string, number> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false
  }

  return Object.entries(value).every(
    ([key, timestamp]) =>
      key.trim().length > 0 &&
      typeof timestamp === 'number' &&
      Number.isSafeInteger(timestamp) &&
      timestamp > 0
  )
}

export function isPlayerProfile(value: unknown): value is StoredPlayerProfile {
  if (typeof value !== 'object' || value === null || !('name' in value)) {
    return false
  }

  if (typeof value.name !== 'string' || value.name.trim().length === 0) {
    return false
  }

  const counters = ['experience', 'digitalEnergy', 'codeFragments'] as const

  if (
    counters.some(
      (key) =>
        key in value &&
        value[key] !== undefined &&
        (typeof value[key] !== 'number' ||
          !Number.isSafeInteger(value[key]) ||
          value[key] < 0)
    )
  ) {
    return false
  }

  if ('speciesCodes' in value && value.speciesCodes !== undefined &&
    !isCountRecord(value.speciesCodes)) {
    return false
  }

  if ('pointOfInterestCooldowns' in value &&
    value.pointOfInterestCooldowns !== undefined &&
    !isTimestampRecord(value.pointOfInterestCooldowns)) {
    return false
  }

  if ('statistics' in value && value.statistics !== undefined &&
    !isPlayerProfileStatistics(value.statistics)) {
    return false
  }

  return true
}
