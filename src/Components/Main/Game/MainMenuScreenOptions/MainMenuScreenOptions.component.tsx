import {
  FaBookOpen,
  FaBoxOpen,
  FaFlask,
  FaLayerGroup,
  FaRightFromBracket
} from 'react-icons/fa6'

import { GameScreenContentPanel } from '../GameScreenContentPanel'
import { MainMenuScreenOption } from '../MainMenuScreenOption'

import { getTexts } from '../../../../Helpers/Language'

import './MainMenuScreenOptions.style.css'

type MainMenuScreenOptionsProps = {
  onOpenDigimons: () => void
  onOpenInventory: () => void
  onOpenEncyclopedia: () => void
  onOpenResearch: () => void
  onOpenLogout: () => void
}

export function MainMenuScreenOptions({
  onOpenDigimons,
  onOpenInventory,
  onOpenEncyclopedia,
  onOpenResearch,
  onOpenLogout
}: MainMenuScreenOptionsProps) {
  const options = [
    {
      title: getTexts('GAME_MENU_DIGIMONS_TITLE'),
      description: getTexts('GAME_MENU_DIGIMONS_DESCRIPTION'),
      icon: <FaLayerGroup aria-hidden="true" />,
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
    }
  ]

  return (
    <GameScreenContentPanel className="main-menu-screen-options">
      <div className="main-menu-screen-options-links">
        {options.map((option) => (
          <MainMenuScreenOption key={option.title} {...option} />
        ))}
      </div>
      <div className="main-menu-screen-options-footer">
        <MainMenuScreenOption
          title={getTexts('GAME_MENU_LOGOUT_TITLE')}
          description={getTexts('GAME_MENU_LOGOUT_DESCRIPTION')}
          icon={<FaRightFromBracket aria-hidden="true" />}
          onClick={onOpenLogout}
        />
      </div>
    </GameScreenContentPanel>
  )
}
