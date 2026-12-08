import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { FaBars } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './MainMenuButton.style.css'

type MainMenuButtonProps = {
  onClick: () => void
}

export const MainMenuButton: FC<MainMenuButtonProps> = ({ onClick }) => (
  <Button
    type="button"
    className="game-control-button main-menu-button"
    aria-label={getTexts('GAME_OPEN_MAIN_MENU')}
    title={getTexts('GAME_OPEN_MAIN_MENU')}
    onClick={onClick}
  >
    <FaBars aria-hidden="true" />
  </Button>
)
