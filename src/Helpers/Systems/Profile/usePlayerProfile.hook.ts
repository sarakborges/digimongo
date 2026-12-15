import { useEffect, useState } from 'react'

import type { DigimonCollectionSort, PlayerProfile } from '../../../Types'
import { subscribePlayerCloudState } from '../PlayerCloud/playerCloudStore.helper'
import { isPlayerCloudConflictError } from '../PlayerCloud/requestPlayerCloud.helper'
import { createEmptyPlayerProfileStatistics } from './createEmptyPlayerProfileStatistics.helper'
import { readPlayerProfile } from './readPlayerProfile.helper'
import { persistPlayerProfile } from './persistPlayerProfile.helper'
import { writePlayerProfile } from './writePlayerProfile.helper'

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
      seenPages: [],
      dailyStreaks: {
        captures: { lastDate: '', days: 0 },
        accessPoints: { lastDate: '', days: 0 }
      }
    })

    await persistPlayerProfile(savedProfile)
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
      await persistPlayerProfile(savedProfile)
      setProfile(savedProfile)
      return true
    } catch (error) {
      if (isPlayerCloudConflictError(error)) throw error
      return false
    }
  }

  async function saveDigimonCollectionSort(
    digimonCollectionSort: DigimonCollectionSort
  ): Promise<void> {
    if (!profile) return

    const savedProfile = writePlayerProfile({
      ...profile,
      digimonCollectionSort
    })

    await persistPlayerProfile(savedProfile)
    setProfile(savedProfile)
  }

  async function markPageSeen(pageId: string): Promise<boolean> {
    if (!profile || !pageId.trim()) return false

    try {
      const savedProfile = writePlayerProfile({
        ...profile,
        seenPages: [...profile.seenPages, pageId]
      })
      await persistPlayerProfile(savedProfile)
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
    markPoiIntroductionSeen: () => markPageSeen('poi'),
    markDungeonIntroductionSeen: () => markPageSeen('dungeon'),
    markPageSeen
  }
}
