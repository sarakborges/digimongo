import type { PlayerProfile } from '../../../Types'

import { PLAYER_PROFILE_STORAGE_KEY } from '../../../Constants/Profile.constants'

export function writePlayerProfile(name: string): PlayerProfile {
  const normalizedName = name.trim()

  if (!normalizedName) {
    throw new Error('A player name is required.')
  }

  if (typeof window === 'undefined') {
    throw new Error('Local storage is not available.')
  }

  const profile = { name: normalizedName }

  window.localStorage.setItem(PLAYER_PROFILE_STORAGE_KEY, JSON.stringify(profile))

  return profile
}
