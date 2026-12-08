import type { FC, ReactNode } from 'react'

import { Button } from '../../../../DesignSystem/Button'

import './MainMenuOption.style.css'

type MainMenuOptionProps = {
  icon: ReactNode
  title: string
  description: string
  onClick: () => void
}

export const MainMenuOption: FC<MainMenuOptionProps> = ({
  icon,
  title,
  description,
  onClick
}) => (
  <Button type="button" className="main-menu-option" onClick={onClick}>
    <span className="main-menu-option-icon">{icon}</span>
    <span className="main-menu-option-copy">
      <strong>{title}</strong>
      <span>{description}</span>
    </span>
  </Button>
)
