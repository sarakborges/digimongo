import type { FriendProfileProps } from './FriendProfile.Type'

import { getTexts } from '@/Helpers/Language/Index'
import { usePlayerFriendProfile } from '@/Helpers/Systems/Friends/Index'

import { ScrollArea } from '@/Components/Atoms/ScrollArea/Index'
import { ContentPanel } from '@/Components/Molecules/ContentPanel/Index'
import { FriendProfileActions } from '@/Components/Molecules/FriendProfileActions/Index'
import { ProfileIdentity } from '@/Components/Molecules/ProfileIdentity/Index'
import { ProfileLevelProgress } from '@/Components/Molecules/ProfileLevelProgress/Index'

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
        <ProfileIdentity name={profile?.name ?? friend.name} readOnly />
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
