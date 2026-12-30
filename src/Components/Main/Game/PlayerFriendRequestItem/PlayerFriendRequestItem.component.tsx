import { FaCheck, FaTrash, FaXmark } from 'react-icons/fa6'

import { usePlayerFriendsContext } from '@/Helpers/Systems/Friends'
import { getTexts } from '@/Helpers/Language'

import { Button } from '@/DesignSystem/Button'

import { PlayerFriendListItem } from '@/Components/Main/Game/PlayerFriendListItem'
import type { PlayerFriendRequestItemProps } from '@/Components/Main/Game/PlayerFriendRequestItem/PlayerFriendRequestItem.type'

export function PlayerFriendRequestItem({
  request,
  mode
}: PlayerFriendRequestItemProps) {
  const { actions } = usePlayerFriendsContext()
  const disabled = actions.friends.isBusy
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
    <PlayerFriendListItem
      name={request.name}
      friendCode={request.friendCode}
      actions={requestActions}
    />
  )
}
