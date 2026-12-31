import { formatFriendCode } from '@/Helpers/Systems/Friends'

import { GameListItem } from '@/DesignSystem/GameListItem'

import { PlayerAvatarIcon } from '@/Components/Main/Game/PlayerAvatarIcon'
import type { FriendListItemProps } from '@/Components/molecules/FriendListItem/FriendListItem.type'

export function FriendListItem({
  name,
  friendCode,
  onClick,
  status,
  actions
}: FriendListItemProps) {
  return (
    <GameListItem
      leading={<PlayerAvatarIcon />}
      content={
        <>
          <strong data-slot="title">{name}</strong>
          <span data-slot="description">{formatFriendCode(friendCode)}</span>
          {status}
        </>
      }
      trailing={actions}
      onClick={onClick}
    />
  )
}
