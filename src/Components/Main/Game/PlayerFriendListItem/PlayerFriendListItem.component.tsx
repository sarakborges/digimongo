import { formatFriendCode } from '@/Helpers/Systems/Friends'

import { GameListItem } from '@/DesignSystem/GameListItem'

import { PlayerAvatarIcon } from '@/Components/Main/Game/PlayerAvatarIcon'
import type { PlayerFriendListItemProps } from '@/Components/Main/Game/PlayerFriendListItem/PlayerFriendListItem.type'

export function PlayerFriendListItem({
  name,
  friendCode,
  onClick,
  status,
  actions
}: PlayerFriendListItemProps) {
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
