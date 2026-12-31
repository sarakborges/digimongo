import type { FC } from 'react'

import { usePlayerProfile } from '@/Helpers/Systems/Profile/Index'

import '@/Components/organisms/ProfileActivity/ProfileActivity.style.css'
import type { ProfileActivityProps } from '@/Components/organisms/ProfileActivity/ProfileActivity.type'
import { ProfileLevelProgress } from '@/Components/molecules/ProfileLevelProgress'
import { ProfileMetricsList } from '@/Components/molecules/ProfileMetricsList'
import { ProfileStreaks } from '@/Components/molecules/ProfileStreaks'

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
        <ProfileStreaks dailyStreaks={dailyStreaks} />
      </div>
      {showMetrics && (
        <ProfileMetricsList profile={profile} />
      )}
    </section>
  )
}
