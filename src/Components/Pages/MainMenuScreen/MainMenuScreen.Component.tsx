import { useState } from 'react'
import type { FC } from 'react'

import { useAppAuthenticationStore } from '@/Stores/AppAuthentication.Store'
import { useGameNavigationStore } from '@/Stores/GameNavigation.Store'

import { getTexts } from '@/Helpers/Language/Index'

import { ScreenCloseButton } from '@/Components/Atoms/ScreenCloseButton/Index'
import { LogoutConfirmationModal } from '@/Components/Organisms/LogoutConfirmationModal/Index'
import { MenuOptions } from '@/Components/Organisms/MenuOptions/Index'
import { ScreenLayout } from '@/Components/Templates/ScreenLayout/Index'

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
      <MenuOptions onOpenLogout={() => setLogoutConfirmationOpen(true)} />
      <LogoutConfirmationModal
        open={logoutConfirmationOpen}
        onCancel={() => setLogoutConfirmationOpen(false)}
        onConfirm={clearSession}
      />
    </ScreenLayout>
  )
}
