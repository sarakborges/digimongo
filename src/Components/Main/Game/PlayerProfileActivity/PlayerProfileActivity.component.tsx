import type { FC } from 'react'

import { PlayerProfileLevelProgress } from '@/Components/Main/Game/PlayerProfileLevelProgress'
import { PlayerProfileMetricsList } from '@/Components/Main/Game/PlayerProfileMetricsList'
import { PlayerProfileStreaks } from '@/Components/Main/Game/PlayerProfileStreaks'
import type { PlayerProfileActivityProps } from '@/Components/Main/Game/PlayerProfileActivity/PlayerProfileActivity.type'

import '@/Components/Main/Game/PlayerProfileActivity/PlayerProfileActivity.style.css'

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
