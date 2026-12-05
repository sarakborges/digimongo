import { useState } from 'react'

import type {
  DigimonCollectionSort,
  DigimonTrainingCost,
  PlayerProfile,
} from '../../../Types'

import {
  PLAYER_XP_PER_CAPTURE,
} from '../../../Constants/PlayerProgression.constants'

import { readPlayerProfile } from './readPlayerProfile.helper'
import { writePlayerProfile } from './writePlayerProfile.helper'

export function usePlayerProfile() {
  const [profile, setProfile] = useState<PlayerProfile | null>(
    readPlayerProfile
  )

  function saveProfile(name: string) {
    const savedProfile = writePlayerProfile({
      name,
      experience: 0,
      digitalEnergy: 0,
      speciesCodes: {}
    })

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

  function addCaptureRewards(
    speciesId: string,
    digitalEnergyReward: number
  ): boolean {
    if (
      !profile ||
      !speciesId.trim() ||
      !Number.isSafeInteger(digitalEnergyReward) ||
      digitalEnergyReward < 0
    ) {
      return false
    }

    try {
      const savedProfile = writePlayerProfile({
        ...profile,
        experience: profile.experience + PLAYER_XP_PER_CAPTURE,
        digitalEnergy: profile.digitalEnergy + digitalEnergyReward,
        speciesCodes: {
          ...profile.speciesCodes,
          [speciesId]: (profile.speciesCodes[speciesId] ?? 0) + 1
        }
      })

      setProfile(savedProfile)

      return true
    } catch {
      return false
    }
  }

  function spendTrainingResources(
    speciesId: string,
    cost: DigimonTrainingCost
  ): boolean {
    if (!profile || !speciesId.trim()) {
      return false
    }

    const speciesCodeCount = profile.speciesCodes[speciesId] ?? 0

    if (
      profile.digitalEnergy < cost.digitalEnergy ||
      speciesCodeCount < cost.speciesCode
    ) {
      return false
    }

    try {
      const savedProfile = writePlayerProfile({
        ...profile,
        digitalEnergy: profile.digitalEnergy - cost.digitalEnergy,
        speciesCodes: {
          ...profile.speciesCodes,
          [speciesId]: speciesCodeCount - cost.speciesCode
        }
      })

      setProfile(savedProfile)

      return true
    } catch {
      return false
    }
  }

  return {
    profile,
    saveProfile,
    saveDigimonCollectionSort,
    addCaptureRewards,
    spendTrainingResources
  }
}
