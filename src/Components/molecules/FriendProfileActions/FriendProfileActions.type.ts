import type { PlayerFriend } from '@/Types'
import type { usePlayerFriendProfile } from '@/Helpers/Systems/Friends/usePlayerFriendProfile.hook'

export type FriendProfileActionsProps = {
  friend: PlayerFriend
  profileState: ReturnType<typeof usePlayerFriendProfile>
}
