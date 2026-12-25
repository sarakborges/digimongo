import type { FC } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { FaBars } from 'react-icons/fa6'
import type { MainMenuButtonProps } from './MainMenuButton.type'

import { getTexts } from '../../../../Helpers/Language'

import './MainMenuButton.style.css'

export const MainMenuButton: FC<MainMenuButtonProps> = ({ onClick }) => (
  <Button
    type="button"
    size="control"
    data-control="main-menu-toggle"
    aria-label={getTexts('GAME_OPEN_MAIN_MENU')}
    title={getTexts('GAME_OPEN_MAIN_MENU')}
    onClick={onClick}
  >
    <FaBars aria-hidden="true" />
  </Button>
)
