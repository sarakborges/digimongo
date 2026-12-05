import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { FaArrowLeft } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './MainMenuScreen.style.css'

type MainMenuScreenProps = {
  onClose: () => void
  onOpenDigimons: () => void
}

export const MainMenuScreen: FC<MainMenuScreenProps> = ({
  onClose,
  onOpenDigimons
}) => (
  <section
    className="main-menu-screen"
    aria-label={getTexts('GAME_PLAYER_OPTIONS')}
  >
    <Button
      type="button"
      className="game-control-button game-back-button"
      aria-label={getTexts('GAME_CLOSE_MENU_RETURN_TO_MAP')}
      title={getTexts('GAME_CLOSE_MENU')}
      onClick={onClose}
    >
      <FaArrowLeft aria-hidden="true" />
    </Button>

    <header className="main-menu-screen-header">
      <h1 className="main-menu-screen-title">{getTexts('GAME_MENU_TITLE')}</h1>
    </header>

    <div className="main-menu-screen-options">
      <button
        type="button"
        className="main-menu-screen-option"
        onClick={onOpenDigimons}
      >
        <span className="main-menu-screen-option-copy">
          <strong>{getTexts('GAME_MENU_DIGIMONS_TITLE')}</strong>
          <span>{getTexts('GAME_MENU_DIGIMONS_DESCRIPTION')}</span>
        </span>
      </button>
    </div>
  </section>
)
