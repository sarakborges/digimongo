import type {
  GameNotification,
  PlayerFriend,
  PlayerFriendSortMethod
} from '../../../../Types'

export type PlayerProfileScreenTabsProps = {
  notifyGameEvent: (notification: GameNotification) => void
  selectedFriend: PlayerFriend | null
  onSelectFriend: (friend: PlayerFriend | null) => void
  friendSortMethod: PlayerFriendSortMethod
  friendSortDirection: 'ascending' | 'descending'
  onSortControlVisibilityChange: (visible: boolean) => void
}
