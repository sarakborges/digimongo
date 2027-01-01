import { getTexts } from '@/Helpers/Language'
import { useGameNavigationStore } from '@/stores/gameNavigation.store'
import { usePlayerProfileScreenState } from '@/Helpers/Systems/Profile/Index'

import { ScreenCloseButton } from '@/Components/atoms/ScreenCloseButton/Index'
import { ScreenLayout } from '@/Components/templates/ScreenLayout/Index'
import { FriendSortButton } from '@/Components/organisms/FriendSortButton/Index'
import { ProfileTabs } from '@/Components/organisms/ProfileTabs/Index'

export function PlayerProfileScreen() {
  const screen = usePlayerProfileScreenState()
  const handleReturnToMap = useGameNavigationStore(
    (state) => state.handleReturnToMap
  )
  const handleClose = () => {
    if (screen.selectedFriendId) {
      screen.setSelectedFriendId(null)
      return
    }

    handleReturnToMap()
  }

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
          onClick={handleClose}
        />
      }
      controls={
        screen.friendSortControlVisible && !screen.selectedFriendId ? (
          <FriendSortButton />
        ) : null
      }
    >
      <ProfileTabs />
    </ScreenLayout>
  )
}
