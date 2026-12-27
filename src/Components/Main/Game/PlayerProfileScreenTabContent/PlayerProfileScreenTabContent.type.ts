import type {
  GameNotification,
  PlayerDailyStreaks,
  PlayerFriend,
  PlayerFriendSortMethod,
  PlayerProfileStatistics,
  SwipeDirection
} from '../../../../Types'

export type PlayerProfileScreenTabContentProps = {
  tab: 'me' | 'friends'
  friendsListResetKey: number
  name: string
  experience: number
  digitalEnergy: number
  codeFragments: number
  discoveredPatternsCount: number
  statistics: PlayerProfileStatistics
  dailyStreaks: PlayerDailyStreaks
  onRenamePlayerName: (name: string) => boolean | Promise<boolean>
  notifyGameEvent: (notification: GameNotification) => void
  selectedFriend: PlayerFriend | null
  onSelectFriend: (friend: PlayerFriend | null) => void
  friendSortMethod: PlayerFriendSortMethod
  friendSortDirection: 'ascending' | 'descending'
  onSortControlVisibilityChange: (visible: boolean) => void
  isFriendsTabActive: boolean
  onBoundarySwipe: (direction: SwipeDirection) => boolean
}
