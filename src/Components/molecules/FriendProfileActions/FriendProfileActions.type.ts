import type { PlayerFriend } from '@/Types'
import type { usePlayerFriendProfile } from '@/Helpers/Systems/Friends/usePlayerFriendProfile.hook'

export type FriendProfileActionsProps = {
  friend: PlayerFriend
  onBack: () => void
  profileState: ReturnType<typeof usePlayerFriendProfile>
}
