import { PlayerFriendAdd } from '../PlayerFriendAdd'
import { PlayerFriendRequests } from '../PlayerFriendRequests'
import { PlayerFriendsList } from '../PlayerFriendsList'
import type { PlayerProfileFriendsTabPageProps } from './PlayerProfileFriendsTabPage.type'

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
