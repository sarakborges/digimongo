import type { PlayerFriendSortMethod } from '@/Types'

export type FriendSortButtonProps = {
  sortMethod: PlayerFriendSortMethod
  sortDirection: 'ascending' | 'descending'
  onSortChange: (method: PlayerFriendSortMethod) => void
}
