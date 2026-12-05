import type { PlayerProfile } from '../../../Types'
import {
  PLAYER_PROFILE_STORAGE_KEY,
} from '../../../Constants/Profile.constants'

import { isDigimonCollectionSort } from './isDigimonCollectionSort.helper'
import { isPlayerProfile } from './isPlayerProfile.helper'

export function readPlayerProfile(): PlayerProfile | null {
  if (typeof window === 'undefined') {
    return null
  }

  try {
    const storedProfile = window.localStorage.getItem(
      PLAYER_PROFILE_STORAGE_KEY
    )

    if (!storedProfile) {
      return null
    }

    const parsedProfile: unknown = JSON.parse(storedProfile)

    if (!isPlayerProfile(parsedProfile)) {
      return null
    }

    return {
      name: parsedProfile.name.trim(),
      experience: parsedProfile.experience ?? 0,
      digitalEnergy: parsedProfile.digitalEnergy ?? 0,
      speciesCodes: parsedProfile.speciesCodes ?? {},
      ...(isDigimonCollectionSort(parsedProfile.digimonCollectionSort)
        ? { digimonCollectionSort: parsedProfile.digimonCollectionSort }
        : {})
    }
  } catch {
    return null
  }
}
