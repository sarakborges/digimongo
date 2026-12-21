import { useState } from 'react'

import type { GameNotification, PlayerFriend } from '../../../../Types'
import { PlayerFriendProfileScreen } from '../PlayerFriendProfileScreen'
import { PlayerProfileFriendsTabs } from '../PlayerProfileFriendsTabs'

import { usePlayerFriendActions } from '../../../../Helpers/Systems/Friends'

import './PlayerProfileFriends.style.css'

type PlayerProfileFriendsProps = {
  notifyGameEvent: (notification: GameNotification) => void
  onBoundarySwipe: (direction: -1 | 1) => boolean
}

export function PlayerProfileFriends({
  notifyGameEvent,
  onBoundarySwipe
}: PlayerProfileFriendsProps) {
  const [selectedFriend, setSelectedFriend] = useState<PlayerFriend | null>(
    null
  )
  const actions = usePlayerFriendActions({ notifyGameEvent })

  if (selectedFriend) {
    const friend =
      actions.friends.friends?.friends.find(
        ({ id }) => id === selectedFriend.id
      ) ?? selectedFriend

    return (
      <div className="player-profile-friends game-screen-tab-panel">
        <PlayerFriendProfileScreen
          friend={friend}
          onBack={() => setSelectedFriend(null)}
          onRemoveFriend={actions.removeFriend}
        />
      </div>
    )
  }

  return (
    <PlayerProfileFriendsTabs
      friends={actions.friends.friends?.friends ?? []}
      sentRequests={actions.friends.friends?.sentRequests ?? []}
      receivedRequests={actions.friends.friends?.receivedRequests ?? []}
      friendCode={actions.friends.friends?.friendCode ?? ''}
      disabled={actions.friends.isBusy}
      onSelectFriend={setSelectedFriend}
      onAddFriend={actions.addFriend}
      onAcceptRequest={actions.acceptRequest}
      onRejectRequest={actions.rejectRequest}
      onCancelRequest={actions.cancelRequest}
      onBoundarySwipe={onBoundarySwipe}
      notifyGameEvent={notifyGameEvent}
    />
  )
}
