import type { PlayerProfile } from '../../../Types'
import { PLAYER_PROFILE_STORAGE_KEY } from '../../../Constants/Profile.constants'
import { isPlayerProfileStatistics } from './isPlayerProfileStatistics.helper'
import { normalizePlayerCountRecord } from './normalizePlayerCountRecord.helper'

export function writePlayerProfile(profile: PlayerProfile): PlayerProfile {
  const normalizedName = profile.name.trim()

  if (!normalizedName) {
    throw new Error('A player name is required.')
  }

  if (!Number.isSafeInteger(profile.experience) || profile.experience < 0) {
    throw new Error('Experience must be a non-negative integer.')
  }

  if (!Number.isSafeInteger(profile.digitalEnergy) || profile.digitalEnergy < 0) {
    throw new Error('Digital Energy must be a non-negative integer.')
  }

  if (!Number.isSafeInteger(profile.codeFragments) || profile.codeFragments < 0) {
    throw new Error('Code Fragments must be a non-negative integer.')
  }

  if (
    typeof profile.hasSeenPoiIntroduction !== 'boolean' ||
    typeof profile.hasSeenDungeonIntroduction !== 'boolean'
  ) {
    throw new Error('Player introduction state is invalid.')
  }

  if (!isPlayerProfileStatistics(profile.statistics)) {
    throw new Error('Player statistics are invalid.')
  }

  if (
    !Array.isArray(profile.discoveredPatterns) ||
    profile.discoveredPatterns.some(
      (speciesId) => typeof speciesId !== 'string' || !speciesId.trim()
    )
  ) {
    throw new Error('Discovered Patterns must contain valid species IDs.')
  }

  const normalizedDiscoveredPatterns = [...new Set(profile.discoveredPatterns)]
  const normalizedSpeciesCodes = normalizePlayerCountRecord(
    profile.speciesCodes,
    'Species Codes'
  )
  const normalizedPointOfInterestCooldowns = Object.fromEntries(
    Object.entries(profile.pointOfInterestCooldowns ?? {}).map(
      ([pointId, timestamp]) => {
        if (!pointId.trim() || !Number.isSafeInteger(timestamp) || timestamp <= 0) {
          throw new Error(
            'Point of Interest cooldowns must contain positive timestamps.'
          )
        }

        return [pointId, timestamp]
      }
    )
  )

  if (typeof window === 'undefined') {
    throw new Error('Local storage is not available.')
  }

  const savedProfile: PlayerProfile = {
    ...profile,
    name: normalizedName,
    speciesCodes: normalizedSpeciesCodes,
    discoveredPatterns: normalizedDiscoveredPatterns,
    pointOfInterestCooldowns: normalizedPointOfInterestCooldowns
  }

  window.localStorage.setItem(
    PLAYER_PROFILE_STORAGE_KEY,
    JSON.stringify(savedProfile)
  )

  return savedProfile
}
