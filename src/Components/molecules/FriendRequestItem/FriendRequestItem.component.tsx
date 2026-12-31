import { FaCheck, FaTrash, FaXmark } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'
import { usePlayerFriendActions } from '@/Helpers/Systems/Friends/Index'

import { Button } from '@/DesignSystem/Button'

import { FriendListItem } from '@/Components/molecules/FriendListItem'
import type { FriendRequestItemProps } from '@/Components/molecules/FriendRequestItem/FriendRequestItem.type'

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
    <FriendListItem
      name={request.name}
      friendCode={request.friendCode}
      actions={requestActions}
    />
  )
}
