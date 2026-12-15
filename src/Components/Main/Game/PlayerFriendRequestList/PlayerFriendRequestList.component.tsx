import type { PlayerFriendRequest } from '../../../../Types'
import { PlayerFriendRequestItem } from '../PlayerFriendRequestItem'

import './PlayerFriendRequestList.style.css'

type PlayerFriendRequestListProps = {
  title: string
  emptyMessage: string
  requests: PlayerFriendRequest[]
  mode: 'sent' | 'received'
  disabled: boolean
  onAccept: (requestId: string) => void
  onReject: (requestId: string) => void
  onCancel: (requestId: string) => void
}

export function PlayerFriendRequestList({
  title,
  emptyMessage,
  requests,
  mode,
  disabled,
  onAccept,
  onReject,
  onCancel
}: PlayerFriendRequestListProps) {
  return (
    <section className="player-friend-request-list" aria-label={title}>
      <h2>{title}</h2>
      {requests.length === 0 ? (
        <p className="player-friend-request-list-empty">{emptyMessage}</p>
      ) : (
        <div className="player-friend-request-list-items">
          {requests.map((request) => (
            <PlayerFriendRequestItem
              key={request.id}
              request={request}
              mode={mode}
              disabled={disabled}
              onAccept={onAccept}
              onReject={onReject}
              onCancel={onCancel}
            />
          ))}
        </div>
      )}
    </section>
  )
}
