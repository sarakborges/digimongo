import type { GameNotification, PlayerFriend } from '../../../../Types'

export type PlayerProfileFriendsProps = {
  notifyGameEvent: (notification: GameNotification) => void
  friendsListResetKey: number
  selectedFriend: PlayerFriend | null
  onSelectFriend: (friend: PlayerFriend | null) => void
  onBoundarySwipe: (direction: -1 | 1) => boolean
  friendSortDirection: 'ascending' | 'descending'
  isFriendsTabActive: boolean
  onSortControlVisibilityChange: (visible: boolean) => void
}
