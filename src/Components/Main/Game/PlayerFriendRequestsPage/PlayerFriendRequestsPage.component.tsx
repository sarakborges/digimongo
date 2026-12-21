import type { PlayerFriendRequest } from '../../../../Types'
import { DigimonCollectionEmptyState } from '../DigimonCollectionEmptyState'
import { PlayerFriendRequestItem } from '../PlayerFriendRequestItem'

import { getTexts } from '../../../../Helpers/Language'

import './PlayerFriendRequestsPage.style.css'

type PlayerFriendRequestsPageProps = {
  requests: PlayerFriendRequest[]
  mode: 'sent' | 'received'
  disabled: boolean
  onAccept: (requestId: string) => void
  onReject: (requestId: string) => void
  onCancel: (requestId: string) => void
}

export function PlayerFriendRequestsPage({
  requests,
  mode,
  disabled,
  onAccept,
  onReject,
  onCancel
}: PlayerFriendRequestsPageProps) {
  const sectionTitle = getTexts(
    mode === 'received'
      ? 'GAME_FRIENDS_REQUESTS_RECEIVED'
      : 'GAME_FRIENDS_REQUESTS_SENT'
  )

  return (
    <section
      className="player-friend-requests-section"
      aria-label={sectionTitle}
    >
      <h3>{sectionTitle}</h3>
      <div className="player-friend-requests-list" role="list">
        {requests.length === 0 ? (
          <div className="player-friend-requests-empty" role="listitem">
            <DigimonCollectionEmptyState
              title={getTexts(
                mode === 'received'
                  ? 'GAME_FRIENDS_RECEIVED_EMPTY_TITLE'
                  : 'GAME_FRIENDS_SENT_EMPTY_TITLE'
              )}
              description={getTexts(
                mode === 'received'
                  ? 'GAME_FRIENDS_RECEIVED_EMPTY_DESCRIPTION'
                  : 'GAME_FRIENDS_SENT_EMPTY_DESCRIPTION'
              )}
            />
          </div>
        ) : (
          requests.map((request) => (
            <PlayerFriendRequestItem
              key={request.id}
              request={request}
              mode={mode}
              disabled={disabled}
              onAccept={onAccept}
              onReject={onReject}
              onCancel={onCancel}
            />
          ))
        )}
      </div>
    </section>
  )
}
