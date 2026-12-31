import type {
  PlayerFriend,
  PlayerFriendSortMethod,
  SwipeDirection
} from '@/Types'

export type FriendsTab = 'list' | 'requests' | 'add'

export type FriendsTabsProps = {
  onSelectFriend: (friend: PlayerFriend) => void
  onBoundarySwipe: (direction: SwipeDirection) => boolean
  friendSortMethod: PlayerFriendSortMethod
  friendSortDirection: 'ascending' | 'descending'
  onSortControlVisibilityChange: (visible: boolean) => void
}
