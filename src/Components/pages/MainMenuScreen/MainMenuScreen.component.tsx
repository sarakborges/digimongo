import { useState } from 'react'
import type { FC } from 'react'

import { getTexts } from '@/Helpers/Language'
import { useGameNavigationStore } from '@/stores/gameNavigation.store'

import { ScreenCloseButton } from '@/Components/atoms/ScreenCloseButton'
import { ScreenLayout } from '@/Components/templates/ScreenLayout'
import { LogoutConfirmationModal } from '@/Components/organisms/LogoutConfirmationModal'
import type { MainMenuScreenProps } from '@/Components/pages/MainMenuScreen/MainMenuScreen.type'
import { MenuOptions } from '@/Components/organisms/MenuOptions'

export const MainMenuScreen: FC<MainMenuScreenProps> = ({ onLogout }) => {
  const [logoutConfirmationOpen, setLogoutConfirmationOpen] = useState(false)
  const handleReturnToMap = useGameNavigationStore(
    (state) => state.handleReturnToMap
  )

  return (
    <ScreenLayout
      data-layer="background"
      data-enter-animation="fade"
      aria-label={getTexts('GAME_PLAYER_OPTIONS')}
      closeButton={
        <ScreenCloseButton
          ariaLabel={getTexts('GAME_CLOSE_MENU_RETURN_TO_MAP')}
          title={getTexts('GAME_CLOSE_MENU')}
          onClick={handleReturnToMap}
        />
      }
    >
      <MenuOptions
        onOpenLogout={() => setLogoutConfirmationOpen(true)}
      />
      <LogoutConfirmationModal
        open={logoutConfirmationOpen}
        onCancel={() => setLogoutConfirmationOpen(false)}
        onConfirm={onLogout}
      />
    </ScreenLayout>
  )
}
