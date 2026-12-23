import type { GameNotification, PlayerFriend } from '../../../../Types'
import { PlayerFriendProfileScreen } from '../PlayerFriendProfileScreen'
import { PlayerProfileFriendsTabs } from '../PlayerProfileFriendsTabs'

import { usePlayerFriendActions } from '../../../../Helpers/Systems/Friends'

import './PlayerProfileFriends.style.css'

type PlayerProfileFriendsProps = {
  notifyGameEvent: (notification: GameNotification) => void
  friendsListResetKey: number
  selectedFriend: PlayerFriend | null
  onSelectFriend: (friend: PlayerFriend | null) => void
  onBoundarySwipe: (direction: -1 | 1) => boolean
  friendSortDirection: 'ascending' | 'descending'
  isFriendsTabActive: boolean
  onSortControlVisibilityChange: (visible: boolean) => void
}

export function PlayerProfileFriends({
  notifyGameEvent,
  friendsListResetKey,
  onBoundarySwipe,
  selectedFriend,
  onSelectFriend,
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
      <div className="player-profile-friends-profile">
        <PlayerFriendProfileScreen
          friend={friend}
          onBack={() => onSelectFriend(null)}
          onRemoveFriend={actions.removeFriend}
          notifyGameEvent={notifyGameEvent}
        />
      </div>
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
      friendSortDirection={friendSortDirection}
      isFriendsTabActive={isFriendsTabActive}
      onSortControlVisibilityChange={onSortControlVisibilityChange}
    />
  )
}
