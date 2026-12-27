import type { PlayerFriendSortMethod } from '@/Types'

export type PlayerFriendsSortButtonProps = {
  sortMethod: PlayerFriendSortMethod
  sortDirection: 'ascending' | 'descending'
  onSortChange: (method: PlayerFriendSortMethod) => void
}
