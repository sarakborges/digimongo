import type { FC } from 'react'

import { FaBars } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'

import { GameScreenBottomControl } from '@/Components/Main/Game/GameScreenBottomControl'
import type { MainMenuButtonProps } from '@/Components/Main/Game/MainMenuButton/MainMenuButton.type'

export const MainMenuButton: FC<MainMenuButtonProps> = ({ onClick }) => (
  <GameScreenBottomControl
    icon={<FaBars aria-hidden="true" />}
    ariaLabel={getTexts('GAME_OPEN_MAIN_MENU')}
    onClick={onClick}
  />
)
