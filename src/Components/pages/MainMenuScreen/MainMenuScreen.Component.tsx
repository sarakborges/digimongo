import { useState } from 'react'
import type { FC } from 'react'

import { getTexts } from '@/Helpers/Language'
import { useAppAuthenticationStore } from '@/stores/AppAuthentication.Store'
import { useGameNavigationStore } from '@/stores/gameNavigation.store'

import { ScreenCloseButton } from '@/Components/atoms/ScreenCloseButton/Index'
import { ScreenLayout } from '@/Components/templates/ScreenLayout/Index'
import { LogoutConfirmationModal } from '@/Components/organisms/LogoutConfirmationModal/Index'
import { MenuOptions } from '@/Components/organisms/MenuOptions/Index'

export function MainMenuScreen() {
  const [logoutConfirmationOpen, setLogoutConfirmationOpen] = useState(false)
  const clearSession = useAppAuthenticationStore((state) => state.clearSession)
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
        onConfirm={clearSession}
      />
    </ScreenLayout>
  )
}
