import { getTexts } from '@/Helpers/Language'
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
      title={name}
      description={formatFriendCode(friendCode)}
      status={status}
      trailing={actions}
      ariaLabel={
        onClick
          ? getTexts('GAME_FRIENDS_OPEN_PROFILE_LABEL', {
              '{{NAME}}': name
            })
          : undefined
      }
      onClick={onClick}
    />
  )
}
