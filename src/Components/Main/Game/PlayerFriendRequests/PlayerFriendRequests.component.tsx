import type { PlayerFriendRequest } from '../../../../Types'
import { PlayerFriendRequestList } from '../PlayerFriendRequestList'

import { getTexts } from '../../../../Helpers/Language'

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
    <div className="player-friend-requests">
      <PlayerFriendRequestList
        title={getTexts('GAME_FRIENDS_REQUESTS_RECEIVED')}
        emptyMessage={getTexts('GAME_FRIENDS_RECEIVED_EMPTY')}
        requests={received}
        mode="received"
        disabled={disabled}
        onAccept={onAccept}
        onReject={onReject}
        onCancel={onCancel}
      />
      <PlayerFriendRequestList
        title={getTexts('GAME_FRIENDS_REQUESTS_SENT')}
        emptyMessage={getTexts('GAME_FRIENDS_SENT_EMPTY')}
        requests={sent}
        mode="sent"
        disabled={disabled}
        onAccept={onAccept}
        onReject={onReject}
        onCancel={onCancel}
      />
    </div>
  )
}
