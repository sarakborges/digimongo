import { useMemo } from 'react'

import { useMutation } from '@tanstack/react-query'

import type { DigimonCollectionSort } from '../../../Types'
import { isPlayerCloudConflictError, usePlayerCloudState } from '../PlayerCloud'
import { createEmptyPlayerProfileStatistics } from './createEmptyPlayerProfileStatistics.helper'
import { persistPlayerProfile } from './persistPlayerProfile.helper'
import { readPlayerProfile } from './readPlayerProfile.helper'
import { writePlayerProfile } from './writePlayerProfile.helper'

export function usePlayerProfile() {
  const { data: storedProfile } = usePlayerCloudState(
    (state) => state.profile
  )
  const { mutateAsync: saveProfileMutation } = useMutation({
    mutationKey: ['player-cloud', 'profile'],
    mutationFn: persistPlayerProfile,
  })
  const profile = useMemo(
    () => readPlayerProfile(storedProfile),
    [storedProfile]
  )

  async function saveProfile(name: string): Promise<void> {
    const savedProfile = writePlayerProfile({
      name,
      experience: 0,
      digitalEnergy: 0,
      availableGifts: 0,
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

    await saveProfileMutation(savedProfile)
  }

  async function renamePlayerName(name: string): Promise<boolean> {
    const normalizedName = name.trim()
    if (!profile || !normalizedName) return false

    try {
      const savedProfile = writePlayerProfile({
        ...profile,
        name: normalizedName
      })
      await saveProfileMutation(savedProfile)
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

    await saveProfileMutation(savedProfile)
  }

  async function markPageSeen(pageId: string): Promise<boolean> {
    if (!profile || !pageId.trim()) return false

    try {
      const savedProfile = writePlayerProfile({
        ...profile,
        seenPages: [...profile.seenPages, pageId]
      })
      await saveProfileMutation(savedProfile)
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
