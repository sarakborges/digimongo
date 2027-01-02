import type { FriendRequestsSectionProps } from './FriendRequestsSection.Type'

import { getTexts } from '@/Helpers/Language/Index'
import { usePlayerFriends } from '@/Helpers/Systems/Friends/Index'

import { EmptyState } from '@/Components/Molecules/EmptyState/Index'
import { FriendRequestItem } from '@/Components/Molecules/FriendRequestItem/Index'

import './FriendRequestsSection.Style.css'

export function FriendRequestsSection({ mode }: FriendRequestsSectionProps) {
  const friends = usePlayerFriends()
  const requests =
    mode === 'sent'
      ? (friends?.sentRequests ?? [])
      : (friends?.receivedRequests ?? [])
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
            <EmptyState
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
            <FriendRequestItem key={request.id} request={request} mode={mode} />
          ))
        )}
      </div>
    </section>
  )
}
