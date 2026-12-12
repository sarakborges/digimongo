import { useEffect, useState } from 'react'

import type {
  DigimonCollectionSort,
  DigimonTrainingCost,
  PlayerProfile
} from '../../../Types'
import { readPlayerProfile } from './readPlayerProfile.helper'
import { writePlayerProfile } from './writePlayerProfile.helper'
import { createEmptyPlayerProfileStatistics } from './createEmptyPlayerProfileStatistics.helper'
import {
  performPlayerCloudAction,
  subscribePlayerCloudState
} from '../PlayerCloud/playerCloudStore.helper'

export function usePlayerProfile() {
  const [profile, setProfile] = useState<PlayerProfile | null>(
    readPlayerProfile
  )

  useEffect(
    () => subscribePlayerCloudState(() => setProfile(readPlayerProfile())),
    []
  )

  function saveProfile(name: string) {
    const savedProfile = writePlayerProfile({
      name,
      experience: 0,
      digitalEnergy: 0,
      speciesCodes: {},
      codeFragments: 0,
      discoveredPatterns: [],
      statistics: createEmptyPlayerProfileStatistics(),
      seenPages: []
    })

    setProfile(savedProfile)
  }

  function renamePlayerName(name: string): boolean {
    const normalizedName = name.trim()
    if (!profile || !normalizedName) return false

    try {
      const savedProfile = writePlayerProfile({
        ...profile,
        name: normalizedName
      })
      setProfile(savedProfile)
      return true
    } catch {
      return false
    }
  }

  function saveDigimonCollectionSort(
    digimonCollectionSort: DigimonCollectionSort
  ) {
    if (!profile) return

    const savedProfile = writePlayerProfile({
      ...profile,
      digimonCollectionSort
    })

    setProfile(savedProfile)
  }

  function markPageSeen(pageId: string): boolean {
    if (!profile || !pageId.trim()) return false
    try {
      const savedProfile = writePlayerProfile({
        ...profile,
        seenPages: [...profile.seenPages, pageId]
      })
      setProfile(savedProfile)
      return true
    } catch {
      return false
    }
  }

  function updateDigitamaStatistic(
    statistic: 'digitamasFound' | 'digitamasHatched'
  ): boolean {
    if (!profile) return false

    try {
      const savedProfile = writePlayerProfile({
        ...profile,
        statistics: {
          ...profile.statistics,
          [statistic]: profile.statistics[statistic] + 1
        }
      })

      setProfile(savedProfile)
      return true
    } catch {
      return false
    }
  }

  async function collectPointOfInterestReward(
    pointId: string,
    idempotencyKey: string
  ): Promise<number | null> {
    const normalizedPointId = pointId.trim()

    if (!profile || !normalizedPointId) {
      return null
    }

    const result = await performPlayerCloudAction<{
      cooldownUntil: number
    }>('/api/players/access-points/interactions', {
      accessPointId: normalizedPointId
    }, idempotencyKey)

    return Number.isSafeInteger(result.cooldownUntil)
      ? result.cooldownUntil
      : null
  }

  function addSpeciesCode(speciesId: string, quantity = 1): boolean {
    if (!profile || !speciesId.trim() || !Number.isSafeInteger(quantity) || quantity <= 0) {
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

  function spendTrainingResources(
    speciesId: string,
    cost: DigimonTrainingCost
  ): boolean {
    if (!profile || !speciesId.trim()) return false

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
    renamePlayerName,
    saveDigimonCollectionSort,
    collectPointOfInterestReward,
    addSpeciesCode,
    spendTrainingResources,
    recordDigitamaFound: () => updateDigitamaStatistic('digitamasFound'),
    recordDigitamaHatched: () => updateDigitamaStatistic('digitamasHatched'),
    markPoiIntroductionSeen: () => markPageSeen('poi'),
    markDungeonIntroductionSeen: () => markPageSeen('dungeon'),
    markPageSeen
  }
}
