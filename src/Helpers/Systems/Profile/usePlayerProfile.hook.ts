import { useState } from 'react'

import type { PlayerProfile } from '../../../Types'

import { readPlayerProfile } from './readPlayerProfile.helper'
import { writePlayerProfile } from './writePlayerProfile.helper'

export function usePlayerProfile() {
  const [profile, setProfile] = useState<PlayerProfile | null>(readPlayerProfile)

  function saveProfile(name: string) {
    const savedProfile = writePlayerProfile(name)

    setProfile(savedProfile)
  }

  return { profile, saveProfile }
}
