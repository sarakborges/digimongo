import { FaCheck, FaTrash, FaXmark } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'
import {
  formatFriendCode,
  usePlayerFriendActions
} from '@/Helpers/Systems/Friends/Index'

import { Button } from '@/DesignSystem/Button'
import { ListItem } from '@/DesignSystem/ListItem/Index'

import { PlayerAvatarIcon } from '@/Components/atoms/PlayerAvatarIcon/Index'
import type { FriendRequestItemProps } from '@/Components/molecules/FriendRequestItem/FriendRequestItem.Type'

export function FriendRequestItem({
  request,
  mode
}: FriendRequestItemProps) {
  const actions = usePlayerFriendActions()
  const disabled = actions.isBusy
  const requestActions =
    mode === 'received' ? (
      <>
        <Button
          type="button"
          size="control"
          aria-label={getTexts('GAME_FRIENDS_ACCEPT_REQUEST_LABEL')}
          title={getTexts('GAME_FRIENDS_ACCEPT_REQUEST_LABEL')}
          disabled={disabled}
          onClick={() => actions.acceptRequest(request.id)}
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
          onClick={() => actions.rejectRequest(request.id)}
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
        onClick={() => actions.cancelRequest(request.id)}
      >
        <FaTrash aria-hidden="true" />
      </Button>
    )

  return (
    <ListItem
      leading={<PlayerAvatarIcon />}
      content={
        <>
          <strong data-slot="title">{request.name}</strong>
          <span data-slot="description">
            {formatFriendCode(request.friendCode)}
          </span>
        </>
      }
      trailing={requestActions}
    />
  )
}
