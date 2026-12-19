import type {
  PlayerDailyStreaks,
  PlayerProfileStatistics
} from '../../../../Types'
import { GameScreenScrollArea } from '../GameScreenScrollArea'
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
    <GameScreenScrollArea
      className="player-profile-screen-content game-screen-tab-panel"
      gutter="none"
      role="tabpanel"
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
  )
}
