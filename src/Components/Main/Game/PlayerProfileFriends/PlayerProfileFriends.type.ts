import type {
  GameNotification,
  PlayerFriend,
  SwipeDirection
} from '../../../../Types'

export type PlayerProfileFriendsProps = {
  notifyGameEvent: (notification: GameNotification) => void
  friendsListResetKey: number
  selectedFriend: PlayerFriend | null
  onSelectFriend: (friend: PlayerFriend | null) => void
  onBoundarySwipe: (direction: SwipeDirection) => boolean
  friendSortDirection: 'ascending' | 'descending'
  isFriendsTabActive: boolean
  onSortControlVisibilityChange: (visible: boolean) => void
}
