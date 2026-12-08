import type { PlayerProfile } from '../../../Types'
import { isPlayerProfileStatistics } from './isPlayerProfileStatistics.helper'

type StoredPlayerProfile = Omit<
  PlayerProfile,
  | 'experience'
  | 'digitalEnergy'
  | 'speciesCodes'
  | 'codeFragments'
  | 'statistics'
  | 'hasSeenPoiIntroduction'
  | 'hasSeenDungeonIntroduction'
> &
  Partial<
    Pick<
      PlayerProfile,
      | 'experience'
      | 'digitalEnergy'
      | 'speciesCodes'
      | 'codeFragments'
      | 'statistics'
      | 'hasSeenPoiIntroduction'
      | 'hasSeenDungeonIntroduction'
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

function hasValidIntroductionFlags(value: Record<string, unknown>) {
  return (
    (value.hasSeenPoiIntroduction === undefined ||
      typeof value.hasSeenPoiIntroduction === 'boolean') &&
    (value.hasSeenDungeonIntroduction === undefined ||
      typeof value.hasSeenDungeonIntroduction === 'boolean')
  )
}

export function isPlayerProfile(value: unknown): value is StoredPlayerProfile {
  if (typeof value !== 'object' || value === null || !('name' in value)) {
    return false
  }

  if (typeof value.name !== 'string' || value.name.trim().length === 0) {
    return false
  }

  const profile = value as Record<string, unknown>
  const counters = ['experience', 'digitalEnergy', 'codeFragments'] as const

  if (
    counters.some(
      (key) =>
        key in profile &&
        profile[key] !== undefined &&
        (typeof profile[key] !== 'number' ||
          !Number.isSafeInteger(profile[key]) ||
          (profile[key] as number) < 0)
    )
  ) {
    return false
  }

  if (
    profile.speciesCodes !== undefined &&
    !isCountRecord(profile.speciesCodes)
  ) {
    return false
  }

  if (
    profile.pointOfInterestCooldowns !== undefined &&
    !isTimestampRecord(profile.pointOfInterestCooldowns)
  ) {
    return false
  }

  if (
    profile.statistics !== undefined &&
    !isPlayerProfileStatistics(profile.statistics)
  ) {
    return false
  }

  return hasValidIntroductionFlags(profile)
}
