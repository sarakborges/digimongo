import { writePlayerProfile } from './WritePlayerProfile.Helper'

import type { PlayerProfile } from '@/Types/Index'

import {
  isPlayerCloudConflictError,
  updatePlayerCloudProfile
} from '@/Helpers/Systems/PlayerCloud/Index'

export async function renamePlayerProfile(
  profile: PlayerProfile | null,
  name: string
): Promise<boolean> {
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
