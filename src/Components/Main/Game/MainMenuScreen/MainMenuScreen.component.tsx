import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { DigimonArtwork } from '../DigimonArtwork'
import { MainMenuScreenOption } from '../MainMenuScreenOption'
import { FaBookOpen, FaXmark } from 'react-icons/fa6'

import { DIGIMON_FALLBACK_ARTWORK } from '../../../../Constants/Digimon.constants'

import { getTexts } from '../../../../Helpers/Language'

import './MainMenuScreen.style.css'

type MainMenuScreenProps = {
  onClose: () => void
  onOpenDigimons: () => void
  onOpenEncyclopedia: () => void
}

export const MainMenuScreen: FC<MainMenuScreenProps> = ({
  onClose,
  onOpenDigimons,
  onOpenEncyclopedia
}) => {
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
      title: getTexts('GAME_MENU_ENCYCLOPEDIA_TITLE'),
      description: getTexts('GAME_MENU_ENCYCLOPEDIA_DESCRIPTION'),
      icon: <FaBookOpen aria-hidden="true" />,
      onClick: onOpenEncyclopedia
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
      <div className="main-menu-screen-options">
        {options.map((option) => (
          <MainMenuScreenOption key={option.title} {...option} />
        ))}
      </div>
    </section>
  )
}
