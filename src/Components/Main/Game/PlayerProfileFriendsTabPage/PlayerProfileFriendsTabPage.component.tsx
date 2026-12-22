import type {
  GameNotification,
  PlayerFriend,
  PlayerFriendRequest
} from '../../../../Types'
import { PlayerFriendAdd } from '../PlayerFriendAdd'
import { PlayerFriendRequests } from '../PlayerFriendRequests'
import { PlayerFriendsList } from '../PlayerFriendsList'

type PlayerFriendsTab = 'list' | 'requests' | 'add'

type PlayerProfileFriendsTabPageProps = {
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
  friendSortDirection: 'ascending' | 'descending'
}

export function PlayerProfileFriendsTabPage({
  tab,
  friends,
  sentRequests,
  receivedRequests,
  friendCode,
  disabled,
  notifyGameEvent,
  onSelectFriend,
  onAddFriend,
  onAcceptRequest,
  onRejectRequest,
  onCancelRequest,
  friendSortDirection
}: PlayerProfileFriendsTabPageProps) {
  if (tab === 'list') {
    return (
      <PlayerFriendsList
        friends={friends}
        sortDirection={friendSortDirection}
        onSelect={onSelectFriend}
      />
    )
  }

  if (tab === 'requests') {
    return (
      <PlayerFriendRequests
        sent={sentRequests}
        received={receivedRequests}
        disabled={disabled}
        onAccept={onAcceptRequest}
        onReject={onRejectRequest}
        onCancel={onCancelRequest}
      />
    )
  }

  return (
    <PlayerFriendAdd
      friendCode={friendCode}
      disabled={disabled}
      onAdd={onAddFriend}
      notifyGameEvent={notifyGameEvent}
    />
  )
}
