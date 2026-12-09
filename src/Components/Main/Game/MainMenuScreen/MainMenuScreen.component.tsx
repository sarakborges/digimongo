import type { FC } from 'react'

import { FaXmark } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import { Button } from '../../../../DesignSystem/Button'
import { MainMenuScreenOption } from '../MainMenuScreenOption'

import './MainMenuScreen.style.css'

type MainMenuScreenProps = {
  onClose: () => void
  onOpenDigimons: () => void
  onOpenEncyclopedia: () => void
  onOpenResearch: () => void
  onOpenQuests: () => void
}

export const MainMenuScreen: FC<MainMenuScreenProps> = ({
  onClose,
  onOpenDigimons,
  onOpenEncyclopedia,
  onOpenResearch,
  onOpenQuests
}) => {
  const options = [
    {
      title: getTexts('GAME_MENU_DIGIMONS_TITLE'),
      description: getTexts('GAME_MENU_DIGIMONS_DESCRIPTION'),
      onClick: onOpenDigimons
    },
    {
      title: getTexts('GAME_MENU_ENCYCLOPEDIA_TITLE'),
      description: getTexts('GAME_MENU_ENCYCLOPEDIA_DESCRIPTION'),
      onClick: onOpenEncyclopedia
    },
    {
      title: getTexts('GAME_MENU_RESEARCH_TITLE'),
      description: getTexts('GAME_MENU_RESEARCH_DESCRIPTION'),
      onClick: onOpenResearch
    },
    {
      title: getTexts('GAME_QUESTS_TITLE'),
      description: getTexts('GAME_MENU_QUESTS_DESCRIPTION'),
      onClick: onOpenQuests
    }
  ]

  return (
    <section
      className="main-menu-screen game-screen-surface"
      aria-label={getTexts('GAME_PLAYER_OPTIONS')}
    >
      <Button
        type="button"
        className="game-control-button game-back-button"
        aria-label={getTexts('GAME_CLOSE_MENU_RETURN_TO_MAP')}
        title={getTexts('GAME_CLOSE_MENU')}
        onClick={onClose}
      >
        <FaXmark aria-hidden="true" />
      </Button>
      <h1 className="main-menu-screen-title">
        {getTexts('GAME_MENU_TITLE')}
      </h1>
      <div className="main-menu-screen-options">
        {options.map((option) => (
          <MainMenuScreenOption key={option.title} {...option} />
        ))}
      </div>
    </section>
  )
}
