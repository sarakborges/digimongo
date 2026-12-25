import { GameListSortScreen } from '../GameListSortScreen'
import { FaArrowDownAZ } from 'react-icons/fa6'
import type { PlayerFriendsSortButtonProps } from './PlayerFriendsSortButton.type'

import { getTexts } from '../../../../Helpers/Language'

export function PlayerFriendsSortButton({
  sortDirection,
  onToggle
}: PlayerFriendsSortButtonProps) {
  const directionKey =
    sortDirection === 'ascending'
      ? 'GAME_COLLECTION_SORT_ASCENDING'
      : 'GAME_COLLECTION_SORT_DESCENDING'
  const directionLabel = getTexts(directionKey)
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
