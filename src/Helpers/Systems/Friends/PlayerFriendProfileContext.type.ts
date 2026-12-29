import type { PlayerFriend } from '../../../Types'
import type { usePlayerFriendProfile } from './usePlayerFriendProfile.hook'

export type PlayerFriendProfileContextValue = ReturnType<
  typeof usePlayerFriendProfile
> & {
  friend: PlayerFriend
  onBack: () => void
}
