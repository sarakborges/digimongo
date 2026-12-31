import type { PlayerFriend, PlayerFriendSortMethod } from '@/Types'

export type PlayerProfileScreenStoreState = {
  selectedFriend: PlayerFriend | null
  friendSortMethod: PlayerFriendSortMethod
  friendSortDirection: 'ascending' | 'descending'
  friendSortControlVisible: boolean
  selectFriend: (friend: PlayerFriend | null) => void
  sortFriendsBy: (method: PlayerFriendSortMethod) => void
  setFriendSortControlVisible: (visible: boolean) => void
  reset: () => void
}
