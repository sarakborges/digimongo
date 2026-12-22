import type { PlayerProfile } from '../../../Types'
import { isDigimonCollectionSort } from './isDigimonCollectionSort.helper'
import { isPlayerDailyStreaks } from './isPlayerDailyStreaks.helper'
import { isPlayerProfileStatistics } from './isPlayerProfileStatistics.helper'

export type StoredPlayerProfile = Omit<
  PlayerProfile,
  | 'experience'
  | 'digitalEnergy'
  | 'availableGifts'
  | 'speciesCodes'
  | 'codeFragments'
  | 'discoveredPatterns'
  | 'statistics'
  | 'seenPages'
  | 'hasSeenPoiIntroduction'
  | 'hasSeenDungeonIntroduction'
> &
  Partial<
    Pick<
      PlayerProfile,
      | 'experience'
      | 'digitalEnergy'
      | 'availableGifts'
      | 'speciesCodes'
      | 'codeFragments'
      | 'discoveredPatterns'
      | 'statistics'
      | 'seenPages'
    >
  > & {
    hasSeenPoiIntroduction?: boolean
    hasSeenDungeonIntroduction?: boolean
  }

export function isPlayerProfile(value: unknown): value is StoredPlayerProfile {
  if (typeof value !== 'object' || value === null || !('name' in value)) {
    return false
  }

  if (typeof value.name !== 'string' || value.name.trim().length === 0) {
    return false
  }

  const profile = value as Record<string, unknown>
  const counters = [
    'experience',
    'digitalEnergy',
    'availableGifts',
    'codeFragments'
  ] as const
  const validCounters = counters.every(
    (key) =>
      profile[key] === undefined ||
      (typeof profile[key] === 'number' &&
        Number.isSafeInteger(profile[key]) &&
        profile[key] >= 0)
  )
  const validDiscoveredPatterns =
    profile.discoveredPatterns === undefined ||
    (Array.isArray(profile.discoveredPatterns) &&
      profile.discoveredPatterns.every(
        (speciesId) =>
          typeof speciesId === 'string' && speciesId.trim().length > 0
      ))
  const validSpeciesCodes =
    profile.speciesCodes === undefined ||
    (typeof profile.speciesCodes === 'object' &&
      profile.speciesCodes !== null &&
      !Array.isArray(profile.speciesCodes) &&
      Object.entries(profile.speciesCodes).every(
        ([key, count]) =>
          key.trim().length > 0 &&
          typeof count === 'number' &&
          Number.isSafeInteger(count) &&
          count >= 0
      ))
  const validFieldCodes =
    profile.fieldCodes === undefined ||
    (typeof profile.fieldCodes === 'object' &&
      profile.fieldCodes !== null &&
      !Array.isArray(profile.fieldCodes) &&
      Object.entries(profile.fieldCodes).every(
        ([key, count]) =>
          key.trim().length > 0 &&
          typeof count === 'number' &&
          Number.isSafeInteger(count) &&
          count >= 0
      ))
  const validAttributeCodes =
    profile.attributeCodes === undefined ||
    (typeof profile.attributeCodes === 'object' &&
      profile.attributeCodes !== null &&
      !Array.isArray(profile.attributeCodes) &&
      Object.entries(profile.attributeCodes).every(
        ([key, count]) =>
          key.trim().length > 0 &&
          typeof count === 'number' &&
          Number.isSafeInteger(count) &&
          count >= 0
      ))
  const validCooldowns =
    profile.pointOfInterestCooldowns === undefined ||
    (typeof profile.pointOfInterestCooldowns === 'object' &&
      profile.pointOfInterestCooldowns !== null &&
      !Array.isArray(profile.pointOfInterestCooldowns) &&
      Object.entries(profile.pointOfInterestCooldowns).every(
        ([key, timestamp]) =>
          key.trim().length > 0 &&
          typeof timestamp === 'number' &&
          Number.isSafeInteger(timestamp) &&
          timestamp > 0
      ))
  const validStatistics =
    profile.statistics === undefined ||
    isPlayerProfileStatistics(profile.statistics)
  const validSeenPages =
    profile.seenPages === undefined ||
    (Array.isArray(profile.seenPages) &&
      profile.seenPages.every(
        (page) => typeof page === 'string' && page.trim().length > 0
      ))
  const validCollectionSort =
    profile.digimonCollectionSort === undefined ||
    isDigimonCollectionSort(profile.digimonCollectionSort)
  const validDailyStreaks =
    profile.dailyStreaks === undefined ||
    isPlayerDailyStreaks(profile.dailyStreaks)
  const validIntroductionFlags =
    (profile.hasSeenPoiIntroduction === undefined ||
      typeof profile.hasSeenPoiIntroduction === 'boolean') &&
    (profile.hasSeenDungeonIntroduction === undefined ||
      typeof profile.hasSeenDungeonIntroduction === 'boolean')

  return (
    validCounters &&
    validSpeciesCodes &&
    validFieldCodes &&
    validAttributeCodes &&
    validDiscoveredPatterns &&
    validCooldowns &&
    validStatistics &&
    validSeenPages &&
    validCollectionSort &&
    validDailyStreaks &&
    validIntroductionFlags
  )
}
