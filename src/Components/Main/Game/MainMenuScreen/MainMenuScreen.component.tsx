import { useState } from 'react'
import type { FC } from 'react'

import { GameScreenBackButton } from '@/Components/Main/Game/GameScreenBackButton'
import { GameScreenLayout } from '@/Components/Main/Game/GameScreenLayout'
import { LogoutConfirmationModal } from '@/Components/Main/Game/LogoutConfirmationModal'
import { MainMenuScreenOptions } from '@/Components/Main/Game/MainMenuScreenOptions'
import type { MainMenuScreenProps } from '@/Components/Main/Game/MainMenuScreen/MainMenuScreen.type'

import { getTexts } from '@/Helpers/Language'

export const MainMenuScreen: FC<MainMenuScreenProps> = ({
  onClose,
  onLogout,
  onOpenDigimons,
  onOpenInventory,
  onOpenEncyclopedia,
  onOpenResearch
}) => {
  const [logoutConfirmationOpen, setLogoutConfirmationOpen] = useState(false)

  return (
    <GameScreenLayout
      layer="background"
      spacing="relaxed"
      topPadding="none"
      enterAnimation="fade"
      aria-label={getTexts('GAME_PLAYER_OPTIONS')}
      closeButton={
        <GameScreenBackButton
          ariaLabel={getTexts('GAME_CLOSE_MENU_RETURN_TO_MAP')}
          title={getTexts('GAME_CLOSE_MENU')}
          onClick={onClose}
        />
      }
    >
      <MainMenuScreenOptions
        onOpenDigimons={onOpenDigimons}
        onOpenInventory={onOpenInventory}
        onOpenEncyclopedia={onOpenEncyclopedia}
        onOpenResearch={onOpenResearch}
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
