import { usePlayerProfile } from '@/Helpers/Systems/Profile'

import { GameScreenContentPanel } from '@/Components/Main/Game/GameScreenContentPanel'
import { GameScreenScrollArea } from '@/Components/Main/Game/GameScreenScrollArea'
import { PlayerProfileActivity } from '@/Components/Main/Game/PlayerProfileActivity'
import { PlayerProfileIdentity } from '@/Components/Main/Game/PlayerProfileIdentity'

export function PlayerProfileMeTab() {
  const { profile, renamePlayerName } = usePlayerProfile()
  if (!profile) return null

  return (
    <GameScreenContentPanel role="tabpanel">
      <GameScreenScrollArea>
        <PlayerProfileIdentity
          name={profile.name}
          onRename={renamePlayerName}
        />
        <PlayerProfileActivity />
      </GameScreenScrollArea>
    </GameScreenContentPanel>
  )
}
