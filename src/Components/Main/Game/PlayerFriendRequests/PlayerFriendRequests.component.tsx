import { usePlayerFriendsContext } from '@/Helpers/Systems/Friends'

import { GameScreenScrollArea } from '@/Components/Main/Game/GameScreenScrollArea'
import '@/Components/Main/Game/PlayerFriendRequests/PlayerFriendRequests.style.css'
import { PlayerFriendRequestsPage } from '@/Components/Main/Game/PlayerFriendRequestsPage'

export function PlayerFriendRequests() {
  const { actions } = usePlayerFriendsContext()
  const friends = actions.friends.friends

  return (
    <GameScreenScrollArea>
      <div className="player-friend-requests">
        <PlayerFriendRequestsPage
          requests={friends?.sentRequests ?? []}
          mode="sent"
          disabled={actions.friends.isBusy}
          onAccept={actions.acceptRequest}
          onReject={actions.rejectRequest}
          onCancel={actions.cancelRequest}
        />
        <PlayerFriendRequestsPage
          requests={friends?.receivedRequests ?? []}
          mode="received"
          disabled={actions.friends.isBusy}
          onAccept={actions.acceptRequest}
          onReject={actions.rejectRequest}
          onCancel={actions.cancelRequest}
        />
      </div>
    </GameScreenScrollArea>
  )
}
