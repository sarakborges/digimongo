import type { PlayerProfile } from '../../../Types'

import { PLAYER_PROFILE_STORAGE_KEY } from '../../../Constants/Profile.constants'

export function writePlayerProfile(profile: PlayerProfile): PlayerProfile {
  const normalizedName = profile.name.trim()

  if (!normalizedName) {
    throw new Error('A player name is required.')
  }

  if (typeof window === 'undefined') {
    throw new Error('Local storage is not available.')
  }

  const savedProfile: PlayerProfile = {
    ...profile,
    name: normalizedName
  }

  window.localStorage.setItem(
    PLAYER_PROFILE_STORAGE_KEY,
    JSON.stringify(savedProfile)
  )

  return savedProfile
}
