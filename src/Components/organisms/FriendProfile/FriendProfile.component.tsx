import { getTexts } from '@/Helpers/Language'
import { usePlayerFriendProfile } from '@/Helpers/Systems/Friends'

import { ContentPanel } from '@/Components/molecules/ContentPanel'
import { ScrollArea } from '@/Components/atoms/ScrollArea'
import { FriendProfileActions } from '@/Components/molecules/FriendProfileActions'
import type { FriendProfileProps } from '@/Components/organisms/FriendProfile/FriendProfile.type'
import { ProfileIdentity } from '@/Components/molecules/ProfileIdentity'
import { ProfileLevelProgress } from '@/Components/molecules/ProfileLevelProgress'

export function FriendProfile({
  friend,
  onBack
}: FriendProfileProps) {
  const profileState = usePlayerFriendProfile(friend.id)

  return (
    <ContentPanel
      enterAnimation="slide-in-from-right"
      controlsPlacement="overlay"
      controls={
        <FriendProfileActions
          friend={friend}
          onBack={onBack}
          profileState={profileState}
        />
      }
      aria-label={getTexts('GAME_FRIENDS_PROFILE_LABEL')}
      role="tabpanel"
    >
      <ScrollArea>
        <ProfileIdentity
          name={profileState.profile?.name ?? friend.name}
          readOnly
        />
        {profileState.profile && (
          <ProfileLevelProgress
            experience={profileState.profile.experience}
            showProgress={false}
          />
        )}
      </ScrollArea>
    </ContentPanel>
  )
}
