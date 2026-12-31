import { useState } from 'react'
import type { FC } from 'react'

import { getTexts } from '@/Helpers/Language'

import { GameScreenBackButton } from '@/Components/Main/Game/GameScreenBackButton'
import { GameScreenLayout } from '@/Components/Main/Game/GameScreenLayout'
import { LogoutConfirmationModal } from '@/Components/Main/Game/LogoutConfirmationModal'
import type { MainMenuScreenProps } from '@/Components/Main/Game/MainMenuScreen/MainMenuScreen.type'
import { MainMenuScreenOptions } from '@/Components/Main/Game/MainMenuScreenOptions'

export const MainMenuScreen: FC<MainMenuScreenProps> = ({
  onNavigate,
  onLogout
}) => {
  const [logoutConfirmationOpen, setLogoutConfirmationOpen] = useState(false)

  return (
    <GameScreenLayout
      data-layer="background"
      data-enter-animation="fade"
      aria-label={getTexts('GAME_PLAYER_OPTIONS')}
      closeButton={
        <GameScreenBackButton
          ariaLabel={getTexts('GAME_CLOSE_MENU_RETURN_TO_MAP')}
          title={getTexts('GAME_CLOSE_MENU')}
          onClick={() => onNavigate('map')}
        />
      }
    >
      <MainMenuScreenOptions
        onOpenDigimons={() => onNavigate('collection')}
        onOpenInventory={() => onNavigate('inventory')}
        onOpenEncyclopedia={() => onNavigate('encyclopedia')}
        onOpenResearch={() => onNavigate('research')}
        onOpenLogout={() => setLogoutConfirmationOpen(true)}
      />
      <LogoutConfirmationModal
        open={logoutConfirmationOpen}
        onCancel={() => setLogoutConfirmationOpen(false)}
        onConfirm={onLogout}
      />
    </GameScreenLayout>
  )
}
