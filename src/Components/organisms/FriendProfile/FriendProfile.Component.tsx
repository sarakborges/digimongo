import { getTexts } from '@/Helpers/Language'
import { usePlayerFriendProfile } from '@/Helpers/Systems/Friends/Index'

import { ContentPanel } from '@/Components/molecules/ContentPanel/Index'
import { ScrollArea } from '@/Components/atoms/ScrollArea/Index'
import { FriendProfileActions } from '@/Components/molecules/FriendProfileActions/Index'
import type { FriendProfileProps } from '@/Components/organisms/FriendProfile/FriendProfile.Type'
import { ProfileIdentity } from '@/Components/molecules/ProfileIdentity/Index'
import { ProfileLevelProgress } from '@/Components/molecules/ProfileLevelProgress/Index'

export function FriendProfile({ friend }: FriendProfileProps) {
  const profileState = usePlayerFriendProfile(friend.id)
  const { profile } = profileState

  return (
    <ContentPanel
      enterAnimation="slide-in-from-right"
      controlsPlacement="overlay"
      controls={
        <FriendProfileActions
          friendshipId={friend.friendshipId}
          profile={profile}
          isGiftBusy={profileState.isBusy}
          sendGift={profileState.sendGift}
          openGift={profileState.openGift}
        />
      }
      aria-label={getTexts('GAME_FRIENDS_PROFILE_LABEL')}
      role="tabpanel"
    >
      <ScrollArea>
        <ProfileIdentity
          name={profile?.name ?? friend.name}
          readOnly
        />
        {profile && (
          <ProfileLevelProgress
            experience={profile.experience}
            showProgress={false}
          />
        )}
      </ScrollArea>
    </ContentPanel>
  )
}
