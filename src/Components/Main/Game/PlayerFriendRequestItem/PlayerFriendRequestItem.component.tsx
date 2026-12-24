import { Button } from '../../../../DesignSystem/Button'
import { GameListItem } from '../../../../DesignSystem/GameListItem'
import type { PlayerFriendRequest } from '../../../../Types'
import { FaCheck, FaTrash, FaXmark } from 'react-icons/fa6'

import { PlayerAvatarIcon } from '../PlayerAvatarIcon'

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
  const actions =
    mode === 'received' ? (
      <>
        <Button
          type="button"
          size="control"
          aria-label={getTexts('GAME_FRIENDS_ACCEPT_REQUEST_LABEL')}
          title={getTexts('GAME_FRIENDS_ACCEPT_REQUEST_LABEL')}
          disabled={disabled}
          onClick={() => onAccept(request.id)}
        >
          <FaCheck aria-hidden="true" />
        </Button>
        <Button
          type="button"
          size="control"
          variant="secondary"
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
        size="control"
        variant="secondary"
        aria-label={getTexts('GAME_FRIENDS_REMOVE_REQUEST_LABEL')}
        title={getTexts('GAME_FRIENDS_REMOVE_REQUEST_LABEL')}
        disabled={disabled}
        onClick={() => onCancel(request.id)}
      >
        <FaTrash aria-hidden="true" />
      </Button>
    )

  return (
    <GameListItem className="player-friend-request-item">
      <span className="game-list-item-leading player-friend-request-avatar">
        <FaUser aria-hidden="true" />
      </span>
      <span className="game-list-item-copy">
        <strong className="game-list-item-title">{request.name}</strong>
        <span className="game-list-item-description">
          {formatFriendCode(request.friendCode)}
        </span>
      </span>
      <span className="game-list-item-trailing">{actions}</span>
    </GameListItem>
  )
}
