import type { FC } from 'react'

import { usePlayerProfile } from '@/Helpers/Systems/Profile'

import '@/Components/Main/Game/PlayerProfileActivity/PlayerProfileActivity.style.css'
import type { PlayerProfileActivityProps } from '@/Components/Main/Game/PlayerProfileActivity/PlayerProfileActivity.type'
import { PlayerProfileLevelProgress } from '@/Components/Main/Game/PlayerProfileLevelProgress'
import { PlayerProfileMetricsList } from '@/Components/Main/Game/PlayerProfileMetricsList'
import { PlayerProfileStreaks } from '@/Components/Main/Game/PlayerProfileStreaks'

export const PlayerProfileActivity: FC<PlayerProfileActivityProps> = ({
  showProgress = true,
  showMetrics = true
}) => {
  const { profile } = usePlayerProfile()
  if (!profile) return null

  const dailyStreaks = profile.dailyStreaks ?? {
    captures: { lastDate: '', days: 0 },
    accessPoints: { lastDate: '', days: 0 }
  }

  return (
    <section className="player-profile-activity">
      <div className="player-profile-activity-progress">
        {showProgress && (
          <PlayerProfileLevelProgress experience={profile.experience} />
        )}
        <PlayerProfileStreaks dailyStreaks={dailyStreaks} />
      </div>
      {showMetrics && (
        <PlayerProfileMetricsList
          codeFragments={profile.codeFragments}
          digitalEnergy={profile.digitalEnergy}
          discoveredPatternsCount={profile.discoveredPatterns.length}
          experience={profile.experience}
          statistics={profile.statistics}
        />
      )}
    </section>
  )
}
