import type { PlayerFriendRequest } from '../../../../Types'
import { GameScreenScrollArea } from '../GameScreenScrollArea'
import { GameScreenTabPanel } from '../GameScreenTabPanel'
import { PlayerFriendRequestsPage } from '../PlayerFriendRequestsPage'

import './PlayerFriendRequests.style.css'

type PlayerFriendRequestsProps = {
  sent: PlayerFriendRequest[]
  received: PlayerFriendRequest[]
  disabled: boolean
  onAccept: (requestId: string) => void
  onReject: (requestId: string) => void
  onCancel: (requestId: string) => void
}

export function PlayerFriendRequests({
  sent,
  received,
  disabled,
  onAccept,
  onReject,
  onCancel
}: PlayerFriendRequestsProps) {
  return (
    <GameScreenTabPanel role="tabpanel">
      <GameScreenScrollArea className="player-friend-requests" gutter="compact">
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
    </GameScreenTabPanel>
  )
}
