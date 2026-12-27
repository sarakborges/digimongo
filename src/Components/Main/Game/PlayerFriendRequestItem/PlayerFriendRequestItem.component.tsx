import { FaCheck, FaTrash, FaXmark } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'

import { Button } from '@/DesignSystem/Button'

import { PlayerFriendListItem } from '@/Components/Main/Game/PlayerFriendListItem'
import type { PlayerFriendRequestItemProps } from '@/Components/Main/Game/PlayerFriendRequestItem/PlayerFriendRequestItem.type'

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
    <PlayerFriendListItem
      name={request.name}
      friendCode={request.friendCode}
      actions={actions}
    />
  )
}
