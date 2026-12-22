import { useState } from 'react'
import type { FC } from 'react'

import { DigimonArtwork } from '../DigimonArtwork'
import { GameScreenBackButton } from '../GameScreenBackButton'
import { LogoutConfirmationModal } from '../LogoutConfirmationModal'
import { MainMenuScreenOption } from '../MainMenuScreenOption'
import {
  FaBookOpen,
  FaBoxOpen,
  FaFlask,
  FaRightFromBracket
} from 'react-icons/fa6'

import { DIGIMON_FALLBACK_ARTWORK } from '../../../../Constants/Digimon.constants'

import { GameScreenLayout } from '../GameScreenLayout'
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
  const options = [
    {
      title: getTexts('GAME_MENU_DIGIMONS_TITLE'),
      description: getTexts('GAME_MENU_DIGIMONS_DESCRIPTION'),
      icon: (
        <DigimonArtwork
          src={DIGIMON_FALLBACK_ARTWORK}
          alt=""
          draggable={false}
        />
      ),
      onClick: onOpenDigimons
    },
    {
      title: getTexts('GAME_MENU_INVENTORY_TITLE'),
      description: getTexts('GAME_MENU_INVENTORY_DESCRIPTION'),
      icon: <FaBoxOpen aria-hidden="true" />,
      onClick: onOpenInventory
    },
    {
      title: getTexts('GAME_MENU_ENCYCLOPEDIA_TITLE'),
      description: getTexts('GAME_MENU_ENCYCLOPEDIA_DESCRIPTION'),
      icon: <FaBookOpen aria-hidden="true" />,
      onClick: onOpenEncyclopedia
    },
    {
      title: getTexts('GAME_MENU_RESEARCH_TITLE'),
      description: getTexts('GAME_MENU_RESEARCH_DESCRIPTION'),
      icon: <FaFlask aria-hidden="true" />,
      onClick: onOpenResearch
    },
    {
      title: getTexts('GAME_MENU_LOGOUT_TITLE'),
      description: getTexts('GAME_MENU_LOGOUT_DESCRIPTION'),
      icon: <FaRightFromBracket aria-hidden="true" />,
      onClick: () => setLogoutConfirmationOpen(true)
    }
  ]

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
      <div className="main-menu-screen-options">
        {options.map((option) => (
          <MainMenuScreenOption key={option.title} {...option} />
        ))}
      </div>
      <LogoutConfirmationModal
        open={logoutConfirmationOpen}
        onCancel={() => setLogoutConfirmationOpen(false)}
        onConfirm={onLogout}
      />
    </GameScreenLayout>
  )
}
