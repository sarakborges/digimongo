import { useState } from 'react'

import type {
  DigimonCollectionSort,
  DigimonTrainingCost,
  PlayerProfile
} from '../../../Types'
import { readPlayerProfile } from './readPlayerProfile.helper'
import { writePlayerProfile } from './writePlayerProfile.helper'

import {
  PLAYER_XP_NO_ERRORS_BONUS,
  PLAYER_XP_PER_CAPTURE,
  PLAYER_XP_PER_POINT_OF_INTEREST
} from '../../../Constants/PlayerProgression.constants'

export function usePlayerProfile() {
  const [profile, setProfile] = useState<PlayerProfile | null>(
    readPlayerProfile
  )

  function saveProfile(name: string) {
    const savedProfile = writePlayerProfile({
      name,
      experience: 0,
      digitalEnergy: 0,
      speciesCodes: {},
      inventory: {}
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
    digitalEnergyReward: number,
    noErrorsBonus = 0
  ): boolean {
    if (
      !profile ||
      !speciesId.trim() ||
      !Number.isSafeInteger(digitalEnergyReward) ||
      digitalEnergyReward < 0 ||
      !Number.isSafeInteger(noErrorsBonus) ||
      noErrorsBonus < 0 ||
      noErrorsBonus > PLAYER_XP_NO_ERRORS_BONUS
    ) {
      return false
    }

    try {
      const savedProfile = writePlayerProfile({
        ...profile,
        experience:
          profile.experience + PLAYER_XP_PER_CAPTURE + noErrorsBonus,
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

  function collectPointOfInterestReward(
    pointId: string,
    cooldownDurationMs: number
  ): number | null {
    const normalizedPointId = pointId.trim()

    if (
      !profile ||
      !normalizedPointId ||
      !Number.isSafeInteger(cooldownDurationMs) ||
      cooldownDurationMs <= 0
    ) {
      return null
    }

    const now = Date.now()
    const currentCooldown =
      profile.pointOfInterestCooldowns?.[normalizedPointId] ?? 0

    if (currentCooldown > now) {
      return null
    }

    const cooldownUntil = now + cooldownDurationMs

    if (!Number.isSafeInteger(cooldownUntil)) {
      return null
    }

    try {
      const savedProfile = writePlayerProfile({
        ...profile,
        experience: profile.experience + PLAYER_XP_PER_POINT_OF_INTEREST,
        pointOfInterestCooldowns: {
          ...profile.pointOfInterestCooldowns,
          [normalizedPointId]: cooldownUntil
        }
      })

      setProfile(savedProfile)
      return cooldownUntil
    } catch {
      return null
    }
  }

  function addSpeciesCode(speciesId: string, quantity = 1): boolean {
    if (
      !profile ||
      !speciesId.trim() ||
      !Number.isSafeInteger(quantity) ||
      quantity <= 0
    ) {
      return false
    }

    try {
      const savedProfile = writePlayerProfile({
        ...profile,
        speciesCodes: {
          ...profile.speciesCodes,
          [speciesId]: (profile.speciesCodes[speciesId] ?? 0) + quantity
        }
      })

      setProfile(savedProfile)

      return true
    } catch {
      return false
    }
  }

  function addInventoryItem(itemId: string, quantity: number): boolean {
    if (
      !profile ||
      !itemId.trim() ||
      !Number.isSafeInteger(quantity) ||
      quantity <= 0
    ) {
      return false
    }

    try {
      const savedProfile = writePlayerProfile({
        ...profile,
        inventory: {
          ...profile.inventory,
          [itemId]: (profile.inventory[itemId] ?? 0) + quantity
        }
      })

      setProfile(savedProfile)

      return true
    } catch {
      return false
    }
  }

  function spendInventoryItem(itemId: string, quantity: number): boolean {
    if (
      !profile ||
      !itemId.trim() ||
      !Number.isSafeInteger(quantity) ||
      quantity <= 0 ||
      (profile.inventory[itemId] ?? 0) < quantity
    ) {
      return false
    }

    try {
      const remainingQuantity = profile.inventory[itemId] - quantity
      const inventory = { ...profile.inventory }

      if (remainingQuantity === 0) {
        delete inventory[itemId]
      } else {
        inventory[itemId] = remainingQuantity
      }

      const savedProfile = writePlayerProfile({
        ...profile,
        inventory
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
    collectPointOfInterestReward,
    addSpeciesCode,
    addInventoryItem,
    spendInventoryItem,
    spendTrainingResources
  }
}
