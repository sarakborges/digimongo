import { PlayerFriendAdd } from '../PlayerFriendAdd'
import { PlayerFriendRequests } from '../PlayerFriendRequests'
import { PlayerFriendsList } from '../PlayerFriendsList'
import type {
  PlayerProfileFriendsTabContentProps
} from '../PlayerProfileFriendsTabs/PlayerProfileFriendsTabs.type'

export function PlayerProfileFriendsTabContent({
  tab,
  sortDirection,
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
  onCancelRequest
}: PlayerProfileFriendsTabContentProps) {
  if (tab === 'list') {
    return (
      <PlayerFriendsList
        friends={friends}
        sortDirection={sortDirection}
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
