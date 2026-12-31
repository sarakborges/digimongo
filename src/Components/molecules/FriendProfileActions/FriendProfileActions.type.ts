import type { usePlayerFriendProfile } from '@/Helpers/Systems/Friends/usePlayerFriendProfile.hook'

export type FriendProfileActionsProps = {
  friendshipId: string
  profileState: ReturnType<typeof usePlayerFriendProfile>
}
