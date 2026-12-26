import { GameListItem } from '../../../../DesignSystem/GameListItem'
import type { PlayerFriendListItemProps } from './PlayerFriendListItem.type'
import { FaUser } from 'react-icons/fa6'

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
      leading={<FaUser aria-hidden="true" />}
      leadingVariant="player-avatar"
      title={name}
      description={formatFriendCode(friendCode)}
      status={status}
      trailing={actions}
      ariaLabel={ariaLabel}
      onClick={onClick}
    />
  )
}
