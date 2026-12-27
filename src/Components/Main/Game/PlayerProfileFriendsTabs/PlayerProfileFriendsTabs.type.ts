import type {
  GameNotification,
  PlayerFriend,
  PlayerFriendRequest,
  PlayerFriendSortMethod,
  SwipeDirection
} from '../../../../Types'

export type PlayerFriendsTab = 'list' | 'requests' | 'add'

export type PlayerProfileFriendsTabsProps = {
  friends: PlayerFriend[]
  sentRequests: PlayerFriendRequest[]
  receivedRequests: PlayerFriendRequest[]
  friendCode: string
  disabled: boolean
  notifyGameEvent: (notification: GameNotification) => void
  onSelectFriend: (friend: PlayerFriend) => void
  onAddFriend: (friendCode: string) => Promise<boolean>
  onAcceptRequest: (requestId: string) => Promise<void>
  onRejectRequest: (requestId: string) => Promise<void>
  onCancelRequest: (requestId: string) => Promise<void>
  onBoundarySwipe: (direction: SwipeDirection) => boolean
  friendSortMethod: PlayerFriendSortMethod
  friendSortDirection: 'ascending' | 'descending'
  isFriendsTabActive: boolean
  onSortControlVisibilityChange: (visible: boolean) => void
}
