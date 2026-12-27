import { FaArrowDownAZ } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'
import { getSortDirectionLabel } from '@/Helpers/Systems/Sorting'

import { GameListSortScreen } from '@/Components/Main/Game/GameListSortScreen'
import type { PlayerFriendsSortButtonProps } from '@/Components/Main/Game/PlayerFriendsSortButton/PlayerFriendsSortButton.type'

export function PlayerFriendsSortButton({
  sortDirection,
  onToggle
}: PlayerFriendsSortButtonProps) {
  const directionLabel = getSortDirectionLabel(sortDirection)
  const sortLabel = getTexts('GAME_FRIENDS_SORT_BUTTON_LABEL', {
    '{{DIRECTION}}': directionLabel
  })

  return (
    <GameListSortScreen
      sortValue="name"
      sortDirection={sortDirection}
      sortOptions={[
        {
          value: 'name',
          label: getTexts('GAME_COLLECTION_SORT_NAME'),
          icon: <FaArrowDownAZ aria-hidden="true" />
        }
      ]}
      sortMenuLabel={sortLabel}
      sortButtonLabel={sortLabel}
      directionLabel={directionLabel}
      onSortChange={onToggle}
    />
  )
}
