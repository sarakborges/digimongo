import { useMemo } from 'react'

import { usePlayerCloudState } from '@/Helpers/Systems/PlayerCloud/Index'
import { markPlayerPageSeen } from './MarkPlayerPageSeen.Helper'
import { readPlayerProfile } from './ReadPlayerProfile.Helper'
import { renamePlayerProfile } from './RenamePlayerProfile.Helper'
import { savePlayerProfile } from './SavePlayerProfile.Helper'

export function usePlayerProfile() {
  const { data: storedProfile } = usePlayerCloudState(
    (state) => state.profile
  )

  const profile = useMemo(
    () => readPlayerProfile(storedProfile),
    [storedProfile]
  )

  return {
    profile,
    saveProfile: savePlayerProfile,
    renamePlayerName: (name: string) => renamePlayerProfile(profile, name),
    markPoiIntroductionSeen: () => markPlayerPageSeen(profile, 'poi'),
    markDungeonIntroductionSeen: () => markPlayerPageSeen(profile, 'dungeon'),
    markPageSeen: (pageId: string) => markPlayerPageSeen(profile, pageId)
  }
}
