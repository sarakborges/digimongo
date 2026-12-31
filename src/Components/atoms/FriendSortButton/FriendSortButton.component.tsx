import { FaArrowDownAZ, FaHashtag } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'
import { getSortDirectionLabel } from '@/Helpers/Systems/Sorting'

import { GameListSortScreen } from '@/Components/Main/Game/GameListSortScreen'
import type { FriendSortButtonProps } from '@/Components/atoms/FriendSortButton/FriendSortButton.type'

export function FriendSortButton({
  sortMethod,
  sortDirection,
  onSortChange
}: FriendSortButtonProps) {
  const directionLabel = getSortDirectionLabel(sortDirection)
  const methodLabel = getTexts(
    sortMethod === 'friendCode'
      ? 'GAME_FRIENDS_FRIEND_CODE_LABEL'
      : 'GAME_COLLECTION_SORT_NAME'
  )
  const sortLabel = getTexts('GAME_FRIENDS_SORT_BUTTON_LABEL', {
    '{{METHOD}}': methodLabel,
    '{{DIRECTION}}': directionLabel
  })

  return (
    <GameListSortScreen
      sortValue={sortMethod}
      sortDirection={sortDirection}
      sortOptions={[
        {
          value: 'name',
          label: getTexts('GAME_COLLECTION_SORT_NAME'),
          icon: <FaArrowDownAZ aria-hidden="true" />
        },
        {
          value: 'friendCode',
          label: getTexts('GAME_FRIENDS_FRIEND_CODE_LABEL'),
          icon: <FaHashtag aria-hidden="true" />
        }
      ]}
      sortButtonLabel={sortLabel}
      onSortChange={onSortChange}
    />
  )
}
