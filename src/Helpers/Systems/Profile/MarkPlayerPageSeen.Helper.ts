import { writePlayerProfile } from './WritePlayerProfile.Helper'

import type { PlayerProfile } from '@/Types/Index'

import { updatePlayerCloudProfile } from '@/Helpers/Systems/PlayerCloud/Index'

export async function markPlayerPageSeen(
  profile: PlayerProfile | null,
  pageId: string
): Promise<boolean> {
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
