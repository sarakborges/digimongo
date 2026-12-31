import type { FC } from 'react'

import { FaBars } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'

import { BottomScreenControl } from '@/Components/Main/Game/BottomScreenControl'
import type { MainMenuButtonProps } from '@/Components/Main/Game/MainMenuButton/MainMenuButton.type'

export const MainMenuButton: FC<MainMenuButtonProps> = ({ onClick }) => (
  <BottomScreenControl
    icon={<FaBars aria-hidden="true" />}
    ariaLabel={getTexts('GAME_OPEN_MAIN_MENU')}
    onClick={onClick}
  />
)
