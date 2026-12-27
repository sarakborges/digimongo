import { PlayerFriendAdd } from '@/Components/Main/Game/PlayerFriendAdd'
import { PlayerFriendRequests } from '@/Components/Main/Game/PlayerFriendRequests'
import { PlayerFriendsList } from '@/Components/Main/Game/PlayerFriendsList'
import type { PlayerProfileFriendsTabPageProps } from '@/Components/Main/Game/PlayerProfileFriendsTabPage/PlayerProfileFriendsTabPage.type'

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
  friendSortMethod,
  friendSortDirection
}: PlayerProfileFriendsTabPageProps) {
  if (tab === 'list') {
    return (
      <PlayerFriendsList
        friends={friends}
        sortDirection={friendSortDirection}
        sortMethod={friendSortMethod}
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
