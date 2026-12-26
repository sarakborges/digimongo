import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import type { MainMenuButtonProps } from './MainMenuButton.type'
import { FaBars } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

import './MainMenuButton.style.css'

export const MainMenuButton: FC<MainMenuButtonProps> = ({ onClick }) => (
  <div className="main-menu-button">
    <Button
      type="button"
      size="control"
      aria-label={getTexts('GAME_OPEN_MAIN_MENU')}
      title={getTexts('GAME_OPEN_MAIN_MENU')}
      onClick={onClick}
    >
      <FaBars aria-hidden="true" />
    </Button>
  </div>
)
