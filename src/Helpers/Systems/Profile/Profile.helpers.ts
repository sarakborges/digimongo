import type { PlayerProfile } from '../../../Types'

export const PLAYER_PROFILE_STORAGE_KEY = 'digimongo_profile'

function isPlayerProfile(value: unknown): value is PlayerProfile {
  if (typeof value !== 'object' || value === null || !('name' in value)) {
    return false
  }

  return typeof value.name === 'string' && value.name.trim().length > 0
}

export function readPlayerProfile(): PlayerProfile | null {
  if (typeof window === 'undefined') {
    return null
  }

  try {
    const storedProfile = window.localStorage.getItem(PLAYER_PROFILE_STORAGE_KEY)

    if (!storedProfile) {
      return null
    }

    const parsedProfile: unknown = JSON.parse(storedProfile)

    if (!isPlayerProfile(parsedProfile)) {
      return null
    }

    return { name: parsedProfile.name.trim() }
  } catch {
    return null
  }
}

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
