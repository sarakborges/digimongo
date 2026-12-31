import type { PlayerFriendRequest } from '@/Types'

export type FriendRequestItemProps = {
  request: PlayerFriendRequest
  mode: 'sent' | 'received'
}
