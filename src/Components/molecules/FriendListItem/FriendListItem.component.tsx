import { formatFriendCode } from '@/Helpers/Systems/Friends/Index'

import { ListItem } from '@/DesignSystem/ListItem'

import { PlayerAvatarIcon } from '@/Components/atoms/PlayerAvatarIcon'
import type { FriendListItemProps } from '@/Components/molecules/FriendListItem/FriendListItem.type'

export function FriendListItem({
  name,
  friendCode,
  onClick,
  status,
  actions
}: FriendListItemProps) {
  return (
    <ListItem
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
