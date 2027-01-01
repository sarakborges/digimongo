import { useGameNavigationStore } from '@/Stores/GameNavigation.Store'

import { getTexts } from '@/Helpers/Language/Index'
import { usePlayerProfileScreenState } from '@/Helpers/Systems/Profile/Index'

import { ScreenCloseButton } from '@/Components/Atoms/ScreenCloseButton/Index'
import { FriendSortButton } from '@/Components/Organisms/FriendSortButton/Index'
import { ProfileTabs } from '@/Components/Organisms/ProfileTabs/Index'
import { ScreenLayout } from '@/Components/Templates/ScreenLayout/Index'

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
