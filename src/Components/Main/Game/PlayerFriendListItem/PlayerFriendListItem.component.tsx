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
    <GameListItem ariaLabel={ariaLabel} onClick={onClick}>
      <PlayerAvatarIcon />
      <span className="game-list-item-copy">
        <strong className="game-list-item-title">{name}</strong>
        <span className="game-list-item-description">
          {formatFriendCode(friendCode)}
        </span>
        {status}
      </span>
      {actions && (
        <span className="game-list-item-trailing">{actions}</span>
      )}
    </GameListItem>
  )
}
