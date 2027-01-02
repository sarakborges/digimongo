import { usePlayerProfileScreenStore } from '@/Stores/PlayerProfileScreen.Store'
import { FaArrowDownAZ, FaHashtag } from 'react-icons/fa6'

import type { PlayerFriendSortMethod } from '@/Types/Index'

import { getTexts } from '@/Helpers/Language/Index'
import { usePlayerProfileScreenState } from '@/Helpers/Systems/Profile/Index'

import { ScreenCloseButton } from '@/Components/Atoms/ScreenCloseButton/Index'
import type { ListSortOption } from '@/Components/Molecules/ListSortOption/ListSortOption.Type'
import { ListSortScreen } from '@/Components/Organisms/ListSortScreen/Index'
import { ProfileTabs } from '@/Components/Organisms/ProfileTabs/Index'
import { ScreenLayout } from '@/Components/Templates/ScreenLayout/Index'

export function PlayerProfileScreen() {
  const screen = usePlayerProfileScreenState()
  const sortMethod = usePlayerProfileScreenStore(
    (state) => state.friendSortMethod
  )
  const sortDirection = usePlayerProfileScreenStore(
    (state) => state.friendSortDirection
  )
  const sortFriendsBy = usePlayerProfileScreenStore(
    (state) => state.sortFriendsBy
  )
  const sortOptions: ListSortOption<PlayerFriendSortMethod>[] = [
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
  ]

  return (
    <ScreenLayout
      data-enter-animation="fade"
      aria-label={getTexts('GAME_PLAYER_PROFILE_LABEL')}
      closeButton={
        <ScreenCloseButton
          ariaLabel={
            screen.selectedFriendId
              ? getTexts('GAME_FRIENDS_PROFILE_BACK_LABEL')
              : getTexts('GAME_CLOSE_MENU')
          }
          onClick={screen.handleClose}
        />
      }
      controls={
        screen.friendSortControlVisible && !screen.selectedFriendId ? (
          <ListSortScreen
            sortValue={sortMethod}
            sortDirection={sortDirection}
            sortOptions={sortOptions}
            onSortChange={sortFriendsBy}
          />
        ) : null
      }
    >
      <ProfileTabs />
    </ScreenLayout>
  )
}
