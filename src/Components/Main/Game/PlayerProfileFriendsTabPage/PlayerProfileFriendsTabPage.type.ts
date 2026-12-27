import type {
  GameNotification,
  PlayerFriend,
  PlayerFriendSortMethod,
  PlayerFriendRequest
} from '../../../../Types'

export type PlayerFriendsTab = 'list' | 'requests' | 'add'

export type PlayerProfileFriendsTabPageProps = {
  tab: PlayerFriendsTab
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
  friendSortMethod: PlayerFriendSortMethod
  friendSortDirection: 'ascending' | 'descending'
}
