import { FaCheck, FaTrash, FaXmark } from 'react-icons/fa6'

import type { PlayerFriendRequest } from '../../../../Types'

import { Button } from '../../../../DesignSystem/Button'

import { getTexts } from '../../../../Helpers/Language'
import { formatFriendCode } from '../../../../Helpers/Systems/Friends'

import './PlayerFriendRequestItem.style.css'

type PlayerFriendRequestItemProps = {
  request: PlayerFriendRequest
  mode: 'sent' | 'received'
  disabled: boolean
  onAccept: (requestId: string) => void
  onReject: (requestId: string) => void
  onCancel: (requestId: string) => void
}

export function PlayerFriendRequestItem({
  request,
  mode,
  disabled,
  onAccept,
  onReject,
  onCancel
}: PlayerFriendRequestItemProps) {
  return (
    <article className="player-friend-request-item">
      <div className="player-friend-request-item-identity">
        <strong>{request.name}</strong>
        <span>{formatFriendCode(request.friendCode)}</span>
      </div>
      <div className="player-friend-request-item-actions">
        {mode === 'received' ? (
          <>
            <Button
              type="button"
              className="player-friend-request-action"
              aria-label={getTexts('GAME_FRIENDS_ACCEPT_REQUEST_LABEL')}
              title={getTexts('GAME_FRIENDS_ACCEPT_REQUEST_LABEL')}
              disabled={disabled}
              onClick={() => onAccept(request.id)}
            >
              <FaCheck aria-hidden="true" />
            </Button>
            <Button
              type="button"
              variant="secondary"
              className="player-friend-request-action"
              aria-label={getTexts('GAME_FRIENDS_REJECT_REQUEST_LABEL')}
              title={getTexts('GAME_FRIENDS_REJECT_REQUEST_LABEL')}
              disabled={disabled}
              onClick={() => onReject(request.id)}
            >
              <FaXmark aria-hidden="true" />
            </Button>
          </>
        ) : (
          <Button
            type="button"
            variant="secondary"
            className="player-friend-request-action"
            aria-label={getTexts('GAME_FRIENDS_REMOVE_REQUEST_LABEL')}
            title={getTexts('GAME_FRIENDS_REMOVE_REQUEST_LABEL')}
            disabled={disabled}
            onClick={() => onCancel(request.id)}
          >
            <FaTrash aria-hidden="true" />
          </Button>
        )}
      </div>
    </article>
  )
}
