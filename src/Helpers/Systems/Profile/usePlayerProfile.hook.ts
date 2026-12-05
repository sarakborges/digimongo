import { useState } from 'react'

import type { DigimonCollectionSort, PlayerProfile } from '../../../Types'

import { readPlayerProfile } from './readPlayerProfile.helper'
import { writePlayerProfile } from './writePlayerProfile.helper'

export function usePlayerProfile() {
  const [profile, setProfile] = useState<PlayerProfile | null>(
    readPlayerProfile
  )

  function saveProfile(name: string) {
    const savedProfile = writePlayerProfile({ name })

    setProfile(savedProfile)
  }

  function saveDigimonCollectionSort(
    digimonCollectionSort: DigimonCollectionSort
  ) {
    if (!profile) {
      return
    }

    const savedProfile = writePlayerProfile({
      ...profile,
      digimonCollectionSort
    })

    setProfile(savedProfile)
  }

  return { profile, saveProfile, saveDigimonCollectionSort }
}
