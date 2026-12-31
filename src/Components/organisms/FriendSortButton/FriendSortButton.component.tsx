import { FaArrowDownAZ, FaHashtag } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'
import { getSortDirectionLabel } from '@/Helpers/Systems/Sorting'
import { usePlayerProfileScreenStore } from '@/stores/playerProfileScreen.store'

import { ListSortScreen } from '@/Components/organisms/ListSortScreen'

export function FriendSortButton() {
  const sortMethod = usePlayerProfileScreenStore(
    (state) => state.friendSortMethod
  )
  const sortDirection = usePlayerProfileScreenStore(
    (state) => state.friendSortDirection
  )
  const sortFriendsBy = usePlayerProfileScreenStore(
    (state) => state.sortFriendsBy
  )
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
    <ListSortScreen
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
      onSortChange={sortFriendsBy}
    />
  )
}
