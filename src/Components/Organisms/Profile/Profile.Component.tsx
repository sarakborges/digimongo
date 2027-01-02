import type { ProfileProps } from './Profile.Type'

import { getTexts } from '@/Helpers/Language/Index'
import { usePlayerFriendProfile } from '@/Helpers/Systems/Friends/Index'
import { usePlayerProfile } from '@/Helpers/Systems/Profile/Index'

import { ScrollArea } from '@/Components/Atoms/ScrollArea/Index'
import { ContentPanel } from '@/Components/Molecules/ContentPanel/Index'
import { FriendProfileActions } from '@/Components/Molecules/FriendProfileActions/Index'
import { ProfileIdentity } from '@/Components/Molecules/ProfileIdentity/Index'
import { ProfileLevelProgress } from '@/Components/Molecules/ProfileLevelProgress/Index'
import { ProfileActivity } from '@/Components/Organisms/ProfileActivity/Index'

export function Profile({ friend }: ProfileProps) {
  const player = usePlayerProfile()
  const friendState = usePlayerFriendProfile(friend?.id ?? '')
  const profile = friend ? friendState.profile : player.profile
  const name = profile?.name ?? friend?.name

  if (!name) return null

  return (
    <ContentPanel
      enterAnimation={friend ? 'slide-in-from-right' : undefined}
      controlsPlacement={friend ? 'overlay' : undefined}
      controls={
        friend ? (
          <FriendProfileActions
            friendshipId={friend.friendshipId}
            profile={friendState.profile}
            isGiftBusy={friendState.isBusy}
            sendGift={friendState.sendGift}
            openGift={friendState.openGift}
          />
        ) : undefined
      }
      aria-label={getTexts(
        friend ? 'GAME_FRIENDS_PROFILE_LABEL' : 'GAME_PLAYER_PROFILE_LABEL'
      )}
      role="tabpanel"
    >
      <ScrollArea>
        <ProfileIdentity
          name={name}
          onRename={friend ? undefined : player.renamePlayerName}
          readOnly={Boolean(friend)}
        />
        {friend ? (
          profile && (
            <ProfileLevelProgress
              experience={profile.experience}
              showProgress={false}
            />
          )
        ) : (
          <ProfileActivity />
        )}
      </ScrollArea>
    </ContentPanel>
  )
}
