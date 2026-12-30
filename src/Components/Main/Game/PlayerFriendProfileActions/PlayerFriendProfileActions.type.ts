import type { PlayerFriend } from '@/Types'
import type { usePlayerFriendProfile } from '@/Helpers/Systems/Friends'

export type PlayerFriendProfileActionsProps = {
  friend: PlayerFriend
  onBack: () => void
  profileState: ReturnType<typeof usePlayerFriendProfile>
}
