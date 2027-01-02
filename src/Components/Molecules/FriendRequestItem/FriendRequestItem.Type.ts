import type { PlayerFriendRequest } from '@/Types/Index'

export type FriendRequestItemProps = {
  request: PlayerFriendRequest
  mode: 'sent' | 'received'
}
