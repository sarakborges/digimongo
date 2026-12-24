import type { PlayerProfileMeTabProps } from './PlayerProfileMeTab.type'
import { GameScreenContentPanel } from '../GameScreenContentPanel'
import { GameScreenScrollArea } from '../GameScreenScrollArea'
import { PlayerProfileActivity } from '../PlayerProfileActivity'
import { PlayerProfileIdentity } from '../PlayerProfileIdentity'

export function PlayerProfileMeTab({
  name,
  experience,
  digitalEnergy,
  codeFragments,
  discoveredPatternsCount,
  statistics,
  dailyStreaks,
  onRenamePlayerName
}: PlayerProfileMeTabProps) {
  return (
    <GameScreenContentPanel role="tabpanel">
      <GameScreenScrollArea variant="player-profile" gutter="none">
        <PlayerProfileIdentity name={name} onRename={onRenamePlayerName} />
        <PlayerProfileActivity
          experience={experience}
          digitalEnergy={digitalEnergy}
          codeFragments={codeFragments}
          discoveredPatternsCount={discoveredPatternsCount}
          statistics={statistics}
          dailyStreaks={dailyStreaks}
        />
      </GameScreenScrollArea>
    </GameScreenContentPanel>
  )
}
