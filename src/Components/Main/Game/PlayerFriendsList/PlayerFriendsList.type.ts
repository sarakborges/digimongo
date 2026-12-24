import type { PlayerFriend } from '../../../../Types'

export type PlayerFriendsListProps = {
  friends: PlayerFriend[]
  sortDirection: 'ascending' | 'descending'
  onSelect: (friend: PlayerFriend) => void
}
