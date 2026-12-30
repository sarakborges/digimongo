import { GameScreenScrollArea } from '@/Components/Main/Game/GameScreenScrollArea'
import '@/Components/Main/Game/PlayerFriendRequests/PlayerFriendRequests.style.css'
import { PlayerFriendRequestsPage } from '@/Components/Main/Game/PlayerFriendRequestsPage'

export function PlayerFriendRequests() {
  return (
    <GameScreenScrollArea>
      <div className="player-friend-requests">
        <PlayerFriendRequestsPage mode="sent" />
        <PlayerFriendRequestsPage mode="received" />
      </div>
    </GameScreenScrollArea>
  )
}
