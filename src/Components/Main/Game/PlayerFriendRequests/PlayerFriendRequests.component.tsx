import { GameScreenScrollArea } from '../GameScreenScrollArea'
import { PlayerFriendRequestsPage } from '../PlayerFriendRequestsPage'
import type { PlayerFriendRequestsProps } from './PlayerFriendRequests.type'

import './PlayerFriendRequests.style.css'

export function PlayerFriendRequests({
  sent,
  received,
  disabled,
  onAccept,
  onReject,
  onCancel
}: PlayerFriendRequestsProps) {
  return (
    <GameScreenScrollArea variant="friend-requests" gutter="compact">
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
    </GameScreenScrollArea>
  )
}
