import type { usePlayerFriendProfile } from '@/Helpers/Systems/Friends/UsePlayerFriendProfile.Hook'

export type FriendProfileActionsProps = {
  friendshipId: string
  profileState: ReturnType<typeof usePlayerFriendProfile>
}
