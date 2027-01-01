import { useMemo } from 'react'

import {
  isPlayerCloudConflictError,
  updatePlayerCloudProfile,
  usePlayerCloudState
} from '@/Helpers/Systems/PlayerCloud/Index'
import { readPlayerProfile } from './ReadPlayerProfile.Helper'
import { savePlayerProfile } from './SavePlayerProfile.Helper'
import { writePlayerProfile } from './WritePlayerProfile.Helper'

export function usePlayerProfile() {
  const { data: storedProfile } = usePlayerCloudState(
    (state) => state.profile
  )

  const profile = useMemo(
    () => readPlayerProfile(storedProfile),
    [storedProfile]
  )

  async function renamePlayerName(name: string): Promise<boolean> {
    const normalizedName = name.trim()
    if (!profile || !normalizedName) return false

    try {
      const savedProfile = writePlayerProfile({
        ...profile,
        name: normalizedName
      })
      await updatePlayerCloudProfile(savedProfile)
      return true
    } catch (error) {
      if (isPlayerCloudConflictError(error)) throw error
      return false
    }
  }

  async function markPageSeen(pageId: string): Promise<boolean> {
    if (!profile || !pageId.trim()) return false

    try {
      const savedProfile = writePlayerProfile({
        ...profile,
        seenPages: [...profile.seenPages, pageId]
      })
      await updatePlayerCloudProfile(savedProfile)
      return true
    } catch {
      return false
    }
  }

  return {
    profile,
    saveProfile: savePlayerProfile,
    renamePlayerName,
    markPoiIntroductionSeen: () => markPageSeen('poi'),
    markDungeonIntroductionSeen: () => markPageSeen('dungeon'),
    markPageSeen
  }
}
