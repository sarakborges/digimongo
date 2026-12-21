import type { FC } from 'react'

import type {
  PlayerDailyStreaks,
  PlayerProfileStatistics
} from '../../../../Types'
import { PlayerProfileLevelProgress } from '../PlayerProfileLevelProgress'
import { PlayerProfileMetricsList } from '../PlayerProfileMetricsList'
import { PlayerProfileStreaks } from '../PlayerProfileStreaks'

import './PlayerProfileActivity.style.css'

type PlayerProfileActivityProps = {
  dailyStreaks: PlayerDailyStreaks
  experience?: number
  digitalEnergy?: number
  codeFragments?: number
  discoveredPatternsCount?: number
  statistics?: PlayerProfileStatistics
  showProgress?: boolean
  showMetrics?: boolean
}

export const PlayerProfileActivity: FC<PlayerProfileActivityProps> = ({
  experience,
  digitalEnergy,
  codeFragments,
  discoveredPatternsCount,
  statistics,
  dailyStreaks,
  showProgress = true,
  showMetrics = true
}) => {
  const canShowMetrics =
    showMetrics &&
    digitalEnergy !== undefined &&
    codeFragments !== undefined &&
    discoveredPatternsCount !== undefined &&
    experience !== undefined &&
    statistics !== undefined

  return (
    <section className="player-profile-activity">
      {showProgress && experience !== undefined && (
        <PlayerProfileLevelProgress experience={experience} />
      )}
      <PlayerProfileStreaks dailyStreaks={dailyStreaks} />
      {canShowMetrics && (
        <PlayerProfileMetricsList
          codeFragments={codeFragments}
          digitalEnergy={digitalEnergy}
          discoveredPatternsCount={discoveredPatternsCount}
          experience={experience}
          statistics={statistics}
        />
      )}
    </section>
  )
}
