import { usePlayerFriendActions } from '@/Helpers/Systems/Friends'

import { PlayerFriendProfileScreen } from '@/Components/Main/Game/PlayerFriendProfileScreen'
import type { PlayerProfileFriendsProps } from '@/Components/Main/Game/PlayerProfileFriends/PlayerProfileFriends.type'
import { PlayerProfileFriendsTabs } from '@/Components/Main/Game/PlayerProfileFriendsTabs'

export function PlayerProfileFriends({
  notifyGameEvent,
  friendsListResetKey,
  onBoundarySwipe,
  selectedFriend,
  onSelectFriend,
  friendSortMethod,
  friendSortDirection,
  isFriendsTabActive,
  onSortControlVisibilityChange
}: PlayerProfileFriendsProps) {
  const actions = usePlayerFriendActions({ notifyGameEvent })

  if (selectedFriend) {
    const friend =
      actions.friends.friends?.friends.find(
        ({ id }) => id === selectedFriend.id
      ) ?? selectedFriend

    return (
      <PlayerFriendProfileScreen
        friend={friend}
        onBack={() => onSelectFriend(null)}
        onRemoveFriend={actions.removeFriend}
        notifyGameEvent={notifyGameEvent}
      />
    )
  }

  return (
    <PlayerProfileFriendsTabs
      key={friendsListResetKey}
      friends={actions.friends.friends?.friends ?? []}
      sentRequests={actions.friends.friends?.sentRequests ?? []}
      receivedRequests={actions.friends.friends?.receivedRequests ?? []}
      friendCode={actions.friends.friends?.friendCode ?? ''}
      disabled={actions.friends.isBusy}
      onSelectFriend={onSelectFriend}
      onAddFriend={actions.addFriend}
      onAcceptRequest={actions.acceptRequest}
      onRejectRequest={actions.rejectRequest}
      onCancelRequest={actions.cancelRequest}
      onBoundarySwipe={onBoundarySwipe}
      notifyGameEvent={notifyGameEvent}
      friendSortMethod={friendSortMethod}
      friendSortDirection={friendSortDirection}
      isFriendsTabActive={isFriendsTabActive}
      onSortControlVisibilityChange={onSortControlVisibilityChange}
    />
  )
}
