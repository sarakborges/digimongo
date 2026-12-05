import type { PlayerProfile } from '../../../Types'

import { PLAYER_PROFILE_STORAGE_KEY } from '../../../Constants/Profile.constants'

export function writePlayerProfile(profile: PlayerProfile): PlayerProfile {
  const normalizedName = profile.name.trim()

  if (!normalizedName) {
    throw new Error('A player name is required.')
  }

  if (!Number.isSafeInteger(profile.experience) || profile.experience < 0) {
    throw new Error('Experience must be a non-negative integer.')
  }

  if (
    !Number.isSafeInteger(profile.digitalEnergy) ||
    profile.digitalEnergy < 0
  ) {
    throw new Error('Digital Energy must be a non-negative integer.')
  }

  const normalizedSpeciesCodes = Object.fromEntries(
    Object.entries(profile.speciesCodes).map(([speciesId, count]) => {
      if (!speciesId.trim() || !Number.isSafeInteger(count) || count < 0) {
        throw new Error('Species Codes must be non-negative integers.')
      }

      return [speciesId, count]
    })
  )

  if (typeof window === 'undefined') {
    throw new Error('Local storage is not available.')
  }

  const savedProfile: PlayerProfile = {
    ...profile,
    name: normalizedName,
    speciesCodes: normalizedSpeciesCodes
  }

  window.localStorage.setItem(
    PLAYER_PROFILE_STORAGE_KEY,
    JSON.stringify(savedProfile)
  )

  return savedProfile
}
