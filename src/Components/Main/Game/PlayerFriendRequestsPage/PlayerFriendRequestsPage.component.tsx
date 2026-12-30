import { usePlayerFriendsContext } from '@/Helpers/Systems/Friends'
import { getTexts } from '@/Helpers/Language'

import { GameEmptyState } from '@/Components/Main/Game/GameEmptyState'
import { PlayerFriendRequestItem } from '@/Components/Main/Game/PlayerFriendRequestItem'
import '@/Components/Main/Game/PlayerFriendRequestsPage/PlayerFriendRequestsPage.style.css'
import type { PlayerFriendRequestsPageProps } from '@/Components/Main/Game/PlayerFriendRequestsPage/PlayerFriendRequestsPage.type'

export function PlayerFriendRequestsPage({
  mode
}: PlayerFriendRequestsPageProps) {
  const { actions } = usePlayerFriendsContext()
  const friends = actions.friends.friends
  const requests =
    mode === 'sent'
      ? friends?.sentRequests ?? []
      : friends?.receivedRequests ?? []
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
            <GameEmptyState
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
              disabled={actions.friends.isBusy}
              onAccept={actions.acceptRequest}
              onReject={actions.rejectRequest}
              onCancel={actions.cancelRequest}
            />
          ))
        )}
      </div>
    </section>
  )
}
