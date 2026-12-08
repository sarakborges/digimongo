import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { FaBookOpen, FaXmark } from 'react-icons/fa6'

import {
  DIGIMON_FALLBACK_ARTWORK
} from '../../../../Constants/Digimon.constants'
import { getTexts } from '../../../../Helpers/Language'
import { DigimonArtwork } from '../DigimonArtwork'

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
}) => (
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
      <button
        type="button"
        className="main-menu-screen-option"
        onClick={onOpenDigimons}
      >
        <span className="main-menu-screen-option-copy">
          <strong>{getTexts('GAME_MENU_DIGIMONS_TITLE')}</strong>
          <span>{getTexts('GAME_MENU_DIGIMONS_DESCRIPTION')}</span>
        </span>
        <span className="main-menu-screen-option-icon">
          <DigimonArtwork
            src={DIGIMON_FALLBACK_ARTWORK}
            alt=""
            draggable={false}
          />
        </span>
      </button>
      <button
        type="button"
        className="main-menu-screen-option"
        onClick={onOpenEncyclopedia}
      >
        <span className="main-menu-screen-option-copy">
          <strong>{getTexts('GAME_MENU_ENCYCLOPEDIA_TITLE')}</strong>
          <span>{getTexts('GAME_MENU_ENCYCLOPEDIA_DESCRIPTION')}</span>
        </span>
        <span className="main-menu-screen-option-icon">
          <FaBookOpen aria-hidden="true" />
        </span>
      </button>
    </div>
  </section>
)
