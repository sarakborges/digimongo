import type { FC } from 'react'
import { FaBars } from 'react-icons/fa6'

import { Button } from '../../../../DesignSystem/Button'

import './MainMenuButton.style.css'

type MainMenuButtonProps = {
  onClick: () => void
}

export const MainMenuButton: FC<MainMenuButtonProps> = ({ onClick }) => (
  <Button
    type="button"
    className="game-control-button main-menu-button"
    aria-label="Open main menu"
    title="Open main menu"
    onClick={onClick}
  >
    <FaBars aria-hidden="true" />
  </Button>
)
