import type { FC } from 'react'

import { FaBookOpen, FaFlask, FaXmark } from 'react-icons/fa6'

import { DIGIMON_FALLBACK_ARTWORK } from '../../../../Constants/Digimon.constants'
import { getTexts } from '../../../../Helpers/Language'
import { Button } from '../../../../DesignSystem/Button'
import { DigimonArtwork } from '../DigimonArtwork'
import { MainMenuOption } from '../MainMenuOption'

import './MainMenuScreen.style.css'

type MainMenuScreenProps = {
  onClose: () => void
  onOpenDigimons: () => void
  onOpenEncyclopedia: () => void
  onOpenResearch: () => void
}

export const MainMenuScreen: FC<MainMenuScreenProps> = ({
  onClose,
  onOpenDigimons,
  onOpenEncyclopedia,
  onOpenResearch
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
      <MainMenuOption
        icon={
          <DigimonArtwork
            src={DIGIMON_FALLBACK_ARTWORK}
            alt=""
            draggable={false}
          />
        }
        title={getTexts('GAME_MENU_DIGIMONS_TITLE')}
        description={getTexts('GAME_MENU_DIGIMONS_DESCRIPTION')}
        onClick={onOpenDigimons}
      />
      <MainMenuOption
        icon={<FaBookOpen aria-hidden="true" />}
        title={getTexts('GAME_MENU_ENCYCLOPEDIA_TITLE')}
        description={getTexts('GAME_MENU_ENCYCLOPEDIA_DESCRIPTION')}
        onClick={onOpenEncyclopedia}
      />
      <MainMenuOption
        icon={<FaFlask aria-hidden="true" />}
        title={getTexts('GAME_MENU_RESEARCH_TITLE')}
        description={getTexts('GAME_MENU_RESEARCH_DESCRIPTION')}
        onClick={onOpenResearch}
      />
    </div>
  </section>
)
