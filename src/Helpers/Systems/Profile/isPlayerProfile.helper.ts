import type { PlayerProfile } from '../../../Types'

type StoredPlayerProfile = Omit<
  PlayerProfile,
  'experience' | 'digitalEnergy' | 'speciesCodes'
> &
  Partial<Pick<PlayerProfile, 'experience' | 'digitalEnergy' | 'speciesCodes'>>

function isSpeciesCodes(value: unknown): value is Record<string, number> {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false
  }

  return Object.entries(value).every(
    ([speciesId, count]) =>
      speciesId.trim().length > 0 &&
      typeof count === 'number' &&
      Number.isSafeInteger(count) &&
      count >= 0
  )
}

export function isPlayerProfile(value: unknown): value is StoredPlayerProfile {
  if (typeof value !== 'object' || value === null || !('name' in value)) {
    return false
  }

  if (typeof value.name !== 'string' || value.name.trim().length === 0) {
    return false
  }

  if (
    'experience' in value &&
    value.experience !== undefined &&
    (typeof value.experience !== 'number' ||
      !Number.isSafeInteger(value.experience) ||
      value.experience < 0)
  ) {
    return false
  }

  if (
    'digitalEnergy' in value &&
    value.digitalEnergy !== undefined &&
    (typeof value.digitalEnergy !== 'number' ||
      !Number.isSafeInteger(value.digitalEnergy) ||
      value.digitalEnergy < 0)
  ) {
    return false
  }

  if (
    'speciesCodes' in value &&
    value.speciesCodes !== undefined &&
    !isSpeciesCodes(value.speciesCodes)
  ) {
    return false
  }

  return true
}
