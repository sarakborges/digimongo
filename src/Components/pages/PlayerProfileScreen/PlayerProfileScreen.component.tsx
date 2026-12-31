import { getTexts } from '@/Helpers/Language'
import { useGameNavigationStore } from '@/stores/gameNavigation.store'
import { usePlayerProfileScreenState } from '@/Helpers/Systems/Profile'

import { ScreenCloseButton } from '@/Components/atoms/ScreenCloseButton'
import { ScreenLayout } from '@/Components/templates/ScreenLayout'
import { FriendSortButton } from '@/Components/organisms/FriendSortButton'
import { ProfileTabs } from '@/Components/organisms/ProfileTabs'

export function PlayerProfileScreen() {
  const screen = usePlayerProfileScreenState()
  const handleReturnToMap = useGameNavigationStore(
    (state) => state.handleReturnToMap
  )
  const handleClose = () => {
    if (screen.selectedFriend) {
      screen.setSelectedFriend(null)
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
            screen.selectedFriend
              ? getTexts('GAME_FRIENDS_PROFILE_BACK_LABEL')
              : getTexts('GAME_CLOSE_MENU')
          }
          onClick={handleClose}
        />
      }
      controls={
        screen.friendSortControlVisible && !screen.selectedFriend ? (
          <FriendSortButton />
        ) : null
      }
    >
      <ProfileTabs />
    </ScreenLayout>
  )
}
