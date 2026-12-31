import type { PlayerFriend, PlayerFriendSortMethod } from '@/Types'

export type FriendListProps = {
  friends: PlayerFriend[]
  sortDirection: 'ascending' | 'descending'
  sortMethod: PlayerFriendSortMethod
  onSelect: (friend: PlayerFriend) => void
}
