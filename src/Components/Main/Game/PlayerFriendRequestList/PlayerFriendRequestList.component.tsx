import type { PlayerFriendRequest } from '../../../../Types'
import { DigimonCollectionEmptyState } from '../DigimonCollectionEmptyState'
import { PlayerFriendRequestItem } from '../PlayerFriendRequestItem'

import './PlayerFriendRequestList.style.css'

type PlayerFriendRequestListProps = {
  title: string
  emptyTitle: string
  emptyDescription: string
  requests: PlayerFriendRequest[]
  mode: 'sent' | 'received'
  disabled: boolean
  onAccept: (requestId: string) => void
  onReject: (requestId: string) => void
  onCancel: (requestId: string) => void
}

export function PlayerFriendRequestList({
  title,
  emptyTitle,
  emptyDescription,
  requests,
  mode,
  disabled,
  onAccept,
  onReject,
  onCancel
}: PlayerFriendRequestListProps) {
  return (
    <section className="player-friend-request-list" aria-label={title}>
      {requests.length === 0 ? (
        <DigimonCollectionEmptyState
          title={emptyTitle}
          description={emptyDescription}
        />
      ) : (
        <>
          <h2>{title}</h2>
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
        </>
      )}
    </section>
  )
}
