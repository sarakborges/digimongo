import type {
  CSSProperties,
  TransitionEventHandler
} from 'react'
import type {
  GameNotification,
  PlayerFriend,
  PlayerFriendRequest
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
  onBoundarySwipe: (direction: -1 | 1) => boolean
}

export type PlayerProfileFriendsTabsContentProps = Pick<
  PlayerProfileFriendsTabsProps,
  | 'friends'
  | 'sentRequests'
  | 'receivedRequests'
  | 'friendCode'
  | 'disabled'
  | 'notifyGameEvent'
  | 'onSelectFriend'
  | 'onAddFriend'
  | 'onAcceptRequest'
  | 'onRejectRequest'
  | 'onCancelRequest'
> & {
  activeTab: PlayerFriendsTab
  sortDirection: 'ascending' | 'descending'
  pageStyle: CSSProperties
  interactionClass: string
  onTransitionEnd: TransitionEventHandler<HTMLDivElement>
}
