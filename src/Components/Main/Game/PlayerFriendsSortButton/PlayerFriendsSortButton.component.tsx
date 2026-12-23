import { FaArrowDownAZ } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'
import { GameListSortScreen } from '../GameListSortScreen'

type PlayerFriendsSortButtonProps = {
  sortDirection: 'ascending' | 'descending'
  onToggle: () => void
}

export function PlayerFriendsSortButton({
  sortDirection,
  onToggle
}: PlayerFriendsSortButtonProps) {
  const directionKey =
    sortDirection === 'ascending'
      ? 'GAME_COLLECTION_SORT_ASCENDING'
      : 'GAME_COLLECTION_SORT_DESCENDING'
  const sortLabel = getTexts('GAME_FRIENDS_SORT_BUTTON_LABEL', {
    '{{DIRECTION}}': getTexts(directionKey)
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
      onSortChange={onToggle}
    />
  )
}
