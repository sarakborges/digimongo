import { FaBars } from 'react-icons/fa6'

import { getTexts } from '@/Helpers/Language'
import { Button } from '@/DesignSystem/Button'
import '@/Components/atoms/MainMenuButton/MainMenuButton.style.css'
import type { MainMenuButtonProps } from '@/Components/atoms/MainMenuButton/MainMenuButton.type'

export const MainMenuButton = ({ onClick }: MainMenuButtonProps) => (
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
