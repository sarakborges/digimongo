import { GameScreenScrollArea } from '@/Components/Main/Game/GameScreenScrollArea'
import { PlayerFriendRequestsPage } from '@/Components/Main/Game/PlayerFriendRequestsPage'
import type { PlayerFriendRequestsProps } from '@/Components/Main/Game/PlayerFriendRequests/PlayerFriendRequests.type'

import '@/Components/Main/Game/PlayerFriendRequests/PlayerFriendRequests.style.css'

export function PlayerFriendRequests({
  sent,
  received,
  disabled,
  onAccept,
  onReject,
  onCancel
}: PlayerFriendRequestsProps) {
  return (
    <GameScreenScrollArea>
      <div className="player-friend-requests">
        <PlayerFriendRequestsPage
          requests={sent}
          mode="sent"
          disabled={disabled}
          onAccept={onAccept}
          onReject={onReject}
          onCancel={onCancel}
        />
        <PlayerFriendRequestsPage
          requests={received}
          mode="received"
          disabled={disabled}
          onAccept={onAccept}
          onReject={onReject}
          onCancel={onCancel}
        />
      </div>
    </GameScreenScrollArea>
  )
}
