import type { FC } from 'react'

import type {
  PlayerDailyStreaks,
  PlayerProfileStatistics
} from '../../../../Types'
import { PlayerProfileLevelProgress } from '../PlayerProfileLevelProgress'
import { PlayerProfileMetricsList } from '../PlayerProfileMetricsList'
import { PlayerProfileStreaks } from '../PlayerProfileStreaks'

import { getTexts } from '../../../../Helpers/Language'

import './PlayerProfileActivity.style.css'

type PlayerProfileActivityProps = {
  experience: number
  digitalEnergy: number
  codeFragments: number
  discoveredPatternsCount: number
  statistics: PlayerProfileStatistics
  dailyStreaks: PlayerDailyStreaks
}

export const PlayerProfileActivity: FC<PlayerProfileActivityProps> = ({
  experience,
  digitalEnergy,
  codeFragments,
  discoveredPatternsCount,
  statistics,
  dailyStreaks
}) => {
  return (
    <section className="player-profile-activity">
      <PlayerProfileLevelProgress experience={experience} />
      <PlayerProfileStreaks dailyStreaks={dailyStreaks} />
      <PlayerProfileMetricsList
        codeFragments={codeFragments}
        digitalEnergy={digitalEnergy}
        discoveredPatternsCount={discoveredPatternsCount}
        experience={experience}
        statistics={statistics}
      />
    </section>
  )
}
