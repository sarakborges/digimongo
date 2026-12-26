import type { FC } from 'react'

import { GameScreenBottomControl } from '../GameScreenBottomControl'
import type { MainMenuButtonProps } from './MainMenuButton.type'
import { FaBars } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

export const MainMenuButton: FC<MainMenuButtonProps> = ({ onClick }) => (
  <GameScreenBottomControl
    icon={<FaBars aria-hidden="true" />}
    ariaLabel={getTexts('GAME_OPEN_MAIN_MENU')}
    onClick={onClick}
  />
)
