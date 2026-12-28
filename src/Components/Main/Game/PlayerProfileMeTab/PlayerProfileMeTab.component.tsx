import { GameScreenContentPanel } from '@/Components/Main/Game/GameScreenContentPanel'
import { GameScreenScrollArea } from '@/Components/Main/Game/GameScreenScrollArea'
import { PlayerProfileActivity } from '@/Components/Main/Game/PlayerProfileActivity'
import { PlayerProfileIdentity } from '@/Components/Main/Game/PlayerProfileIdentity'
import type { PlayerProfileMeTabProps } from '@/Components/Main/Game/PlayerProfileMeTab/PlayerProfileMeTab.type'

export function PlayerProfileMeTab({
  name,
  onRenamePlayerName
}: PlayerProfileMeTabProps) {
  return (
    <GameScreenContentPanel role="tabpanel">
      <GameScreenScrollArea>
        <PlayerProfileIdentity name={name} onRename={onRenamePlayerName} />
        <PlayerProfileActivity />
      </GameScreenScrollArea>
    </GameScreenContentPanel>
  )
}
