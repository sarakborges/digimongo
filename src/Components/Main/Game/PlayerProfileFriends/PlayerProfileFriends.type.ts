import type {
  GameNotification,
  PlayerFriend,
  PlayerFriendSortMethod,
  SwipeDirection
} from '../../../../Types'

export type PlayerProfileFriendsProps = {
  notifyGameEvent: (notification: GameNotification) => void
  friendsListResetKey: number
  selectedFriend: PlayerFriend | null
  onSelectFriend: (friend: PlayerFriend | null) => void
  onBoundarySwipe: (direction: SwipeDirection) => boolean
  friendSortMethod: PlayerFriendSortMethod
  friendSortDirection: 'ascending' | 'descending'
  isFriendsTabActive: boolean
  onSortControlVisibilityChange: (visible: boolean) => void
}
