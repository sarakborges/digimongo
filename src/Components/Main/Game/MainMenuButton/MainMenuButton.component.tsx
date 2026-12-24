import { GameIconButton } from '../GameIconButton'
import type { MainMenuButtonProps } from './MainMenuButton.type'
import { FaBars } from 'react-icons/fa6'

import { getTexts } from '../../../../Helpers/Language'

export function MainMenuButton({ onClick }: MainMenuButtonProps) {
  const label = getTexts('GAME_OPEN_MAIN_MENU')

  return (
    <GameIconButton
      icon={<FaBars aria-hidden="true" />}
      ariaLabel={label}
      title={label}
      placement="main-menu"
      onClick={onClick}
    />
  )
}
