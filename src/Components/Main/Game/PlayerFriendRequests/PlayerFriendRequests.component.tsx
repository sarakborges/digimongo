import { ScrollArea } from '@/Components/atoms/ScrollArea'
import '@/Components/Main/Game/PlayerFriendRequests/PlayerFriendRequests.style.css'
import { PlayerFriendRequestsPage } from '@/Components/Main/Game/PlayerFriendRequestsPage'

export function PlayerFriendRequests() {
  return (
    <ScrollArea>
      <div className="player-friend-requests">
        <PlayerFriendRequestsPage mode="sent" />
        <PlayerFriendRequestsPage mode="received" />
      </div>
    </ScrollArea>
  )
}
