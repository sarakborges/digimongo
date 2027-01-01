import type { PlayerFriendSortMethod } from '@/Types/Index'

export type PlayerProfileScreenStoreState = {
  selectedFriendId: string | null
  friendSortMethod: PlayerFriendSortMethod
  friendSortDirection: 'ascending' | 'descending'
  friendSortControlVisible: boolean
  selectFriend: (friendId: string | null) => void
  sortFriendsBy: (method: PlayerFriendSortMethod) => void
  setFriendSortControlVisible: (visible: boolean) => void
  reset: () => void
}
