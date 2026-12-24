import type {
  PlayerDailyStreaks,
  PlayerProfileStatistics
} from '../../../../Types'
import { GameScreenContentPanel } from '../GameScreenContentPanel'
import { GameScreenScrollArea } from '../GameScreenScrollArea'
import { PlayerProfileActivity } from '../PlayerProfileActivity'
import { PlayerProfileIdentity } from '../PlayerProfileIdentity'


type PlayerProfileMeTabProps = {
  name: string
  experience: number
  digitalEnergy: number
  codeFragments: number
  discoveredPatternsCount: number
  statistics: PlayerProfileStatistics
  dailyStreaks: PlayerDailyStreaks
  onRenamePlayerName: (name: string) => boolean | Promise<boolean>
}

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
      <GameScreenScrollArea
        variant="player-profile"
        gutter="none"
      >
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
