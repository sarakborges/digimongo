import { useEffect, useState } from 'react'

import type { DigimonCollectionSort, PlayerProfile } from '../../../Types'
import { readPlayerProfile } from './readPlayerProfile.helper'
import { writePlayerProfile } from './writePlayerProfile.helper'
import { createEmptyPlayerProfileStatistics } from './createEmptyPlayerProfileStatistics.helper'
import {
  flushPlayerCloudChanges,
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

  async function saveProfile(name: string): Promise<void> {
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

    await flushPlayerCloudChanges()
    setProfile(savedProfile)
  }

  async function renamePlayerName(name: string): Promise<boolean> {
    const normalizedName = name.trim()
    if (!profile || !normalizedName) return false

    try {
      const savedProfile = writePlayerProfile({
        ...profile,
        name: normalizedName
      })
      await flushPlayerCloudChanges()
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
    }>(
      '/api/players/access-points/interactions',
      { accessPointId: normalizedPointId },
      idempotencyKey
    )

    return Number.isSafeInteger(result.cooldownUntil)
      ? result.cooldownUntil
      : null
  }

  return {
    profile,
    saveProfile,
    renamePlayerName,
    saveDigimonCollectionSort,
    collectPointOfInterestReward,
    markPoiIntroductionSeen: () => markPageSeen('poi'),
    markDungeonIntroductionSeen: () => markPageSeen('dungeon'),
    markPageSeen
  }
}
