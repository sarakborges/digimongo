import { useState } from 'react'
import type { FC } from 'react'

import { GameScreenBackButton } from '../GameScreenBackButton'
import { GameScreenLayout } from '../GameScreenLayout'
import { LogoutConfirmationModal } from '../LogoutConfirmationModal'
import { MainMenuScreenOptions } from '../MainMenuScreenOptions'

import { getTexts } from '../../../../Helpers/Language'

import './MainMenuScreen.style.css'

type MainMenuScreenProps = {
  onClose: () => void
  onLogout: () => void
  onOpenDigimons: () => void
  onOpenInventory: () => void
  onOpenEncyclopedia: () => void
  onOpenResearch: () => void
}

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
      className="main-menu-screen game-screen-surface"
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
