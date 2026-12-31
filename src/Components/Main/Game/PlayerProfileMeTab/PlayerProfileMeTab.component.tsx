import { usePlayerProfile } from '@/Helpers/Systems/Profile'

import { ContentPanel } from '@/Components/molecules/ContentPanel'
import { ScrollArea } from '@/Components/atoms/ScrollArea'
import { PlayerProfileActivity } from '@/Components/Main/Game/PlayerProfileActivity'
import { PlayerProfileIdentity } from '@/Components/Main/Game/PlayerProfileIdentity'

export function PlayerProfileMeTab() {
  const { profile, renamePlayerName } = usePlayerProfile()
  if (!profile) return null

  return (
    <ContentPanel role="tabpanel">
      <ScrollArea>
        <PlayerProfileIdentity
          name={profile.name}
          onRename={renamePlayerName}
        />
        <PlayerProfileActivity />
      </ScrollArea>
    </ContentPanel>
  )
}
