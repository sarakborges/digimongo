import { DigimonCollectionEmptyState } from '@/Components/Main/Game/DigimonCollectionEmptyState'
import { PlayerFriendRequestItem } from '@/Components/Main/Game/PlayerFriendRequestItem'
import type { PlayerFriendRequestsPageProps } from '@/Components/Main/Game/PlayerFriendRequestsPage/PlayerFriendRequestsPage.type'

import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Game/PlayerFriendRequestsPage/PlayerFriendRequestsPage.style.css'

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
      <h3 data-slot="section-title">{sectionTitle}</h3>
      <div className="player-friend-requests-list" role="list">
        {requests.length === 0 ? (
          <div className="player-friend-requests-empty" role="listitem">
            <DigimonCollectionEmptyState
              title={getTexts(
                mode === 'received'
                  ? 'GAME_FRIENDS_RECEIVED_EMPTY_TITLE'
                  : 'GAME_FRIENDS_SENT_EMPTY_TITLE'
              )}
              fullWidth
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
