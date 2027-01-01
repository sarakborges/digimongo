import { usePlayerProfileScreenStore } from '@/Stores/PlayerProfileScreen.Store'
import { FaArrowDownAZ, FaHashtag } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language/Index'

import { ListSortScreen } from '@/Components/Organisms/ListSortScreen/Index'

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
      onSortChange={sortFriendsBy}
    />
  )
}
