import type { FC } from 'react'

import { usePlayerProfile } from '@/Helpers/Systems/Profile'

import '@/Components/organisms/ProfileActivity/ProfileActivity.style.css'
import type { ProfileActivityProps } from '@/Components/organisms/ProfileActivity/ProfileActivity.type'
import { ProfileLevelProgress } from '@/Components/molecules/ProfileLevelProgress'
import { PlayerProfileMetricsList } from '@/Components/Main/Game/PlayerProfileMetricsList'
import { PlayerProfileStreaks } from '@/Components/Main/Game/PlayerProfileStreaks'

export const ProfileActivity: FC<ProfileActivityProps> = ({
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
          <ProfileLevelProgress experience={profile.experience} />
        )}
        <PlayerProfileStreaks dailyStreaks={dailyStreaks} />
      </div>
      {showMetrics && (
        <PlayerProfileMetricsList profile={profile} />
      )}
    </section>
  )
}
