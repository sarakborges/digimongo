import type {
  GameNotification,
  PlayerFriend,
  PlayerFriendSortMethod,
  SwipeDirection
} from '../../../../Types'

export type PlayerProfileScreenTabContentProps = {
  tab: 'me' | 'friends'
  friendsListResetKey: number
  notifyGameEvent: (notification: GameNotification) => void
  selectedFriend: PlayerFriend | null
  onSelectFriend: (friend: PlayerFriend | null) => void
  friendSortMethod: PlayerFriendSortMethod
  friendSortDirection: 'ascending' | 'descending'
  onSortControlVisibilityChange: (visible: boolean) => void
  isFriendsTabActive: boolean
  onBoundarySwipe: (direction: SwipeDirection) => boolean
}
