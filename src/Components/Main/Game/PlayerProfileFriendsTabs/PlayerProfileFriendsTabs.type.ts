import type {
  PlayerFriend,
  PlayerFriendSortMethod,
  SwipeDirection
} from '../../../../Types'

export type PlayerFriendsTab = 'list' | 'requests' | 'add'

export type PlayerProfileFriendsTabsProps = {
  onSelectFriend: (friend: PlayerFriend) => void
  onBoundarySwipe: (direction: SwipeDirection) => boolean
  friendSortMethod: PlayerFriendSortMethod
  friendSortDirection: 'ascending' | 'descending'
  isFriendsTabActive: boolean
  onSortControlVisibilityChange: (visible: boolean) => void
}
