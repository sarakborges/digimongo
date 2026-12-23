import type {
  PlayerDailyStreaks,
  PlayerProfileStatistics
} from '../../../../Types'
import { GameScreenScrollArea } from '../GameScreenScrollArea'
import { GameScreenTabPanel } from '../GameScreenTabPanel'
import { PlayerProfileActivity } from '../PlayerProfileActivity'
import { PlayerProfileIdentity } from '../PlayerProfileIdentity'

import './PlayerProfileMeTab.style.css'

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
    <GameScreenTabPanel role="tabpanel">
      <GameScreenScrollArea
        className="player-profile-screen-content"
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
    </GameScreenTabPanel>
  )
}
