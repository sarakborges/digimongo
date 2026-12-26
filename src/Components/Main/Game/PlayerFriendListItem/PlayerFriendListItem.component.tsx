import { GameListItem } from '../../../../DesignSystem/GameListItem'
import { PlayerAvatarIcon } from '../PlayerAvatarIcon'
import type { PlayerFriendListItemProps } from './PlayerFriendListItem.type'

import { formatFriendCode } from '../../../../Helpers/Systems/Friends'

export function PlayerFriendListItem({
  name,
  friendCode,
  ariaLabel,
  onClick,
  status,
  actions
}: PlayerFriendListItemProps) {
  return (
    <GameListItem
      leading={<PlayerAvatarIcon />}
      title={name}
      description={formatFriendCode(friendCode)}
      status={status}
      trailing={actions}
      ariaLabel={ariaLabel}
      onClick={onClick}
    />
  )
}
