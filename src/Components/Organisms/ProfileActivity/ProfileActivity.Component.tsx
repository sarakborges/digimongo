import { usePlayerProfile } from '@/Helpers/Systems/Profile/Index'

import { ProfileLevelProgress } from '@/Components/Molecules/ProfileLevelProgress/Index'
import { ProfileMetricsList } from '@/Components/Molecules/ProfileMetricsList/Index'
import { ProfileStreaks } from '@/Components/Molecules/ProfileStreaks/Index'

import './ProfileActivity.Style.css'

export function ProfileActivity() {
  const { profile } = usePlayerProfile()
  if (!profile) return null

  const dailyStreaks = profile.dailyStreaks ?? {
    captures: { lastDate: '', days: 0 },
    accessPoints: { lastDate: '', days: 0 }
  }

  return (
    <section className="player-profile-activity">
      <div className="player-profile-activity-progress">
        <ProfileLevelProgress experience={profile.experience} />
        <ProfileStreaks dailyStreaks={dailyStreaks} />
      </div>
      <ProfileMetricsList profile={profile} />
    </section>
  )
}
