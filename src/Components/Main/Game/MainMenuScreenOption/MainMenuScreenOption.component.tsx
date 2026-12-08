import type { ReactNode } from 'react'

import { Button } from '../../../../DesignSystem/Button'

import './MainMenuScreenOption.style.css'

type MainMenuScreenOptionProps = {
  title: string
  description: string
  icon: ReactNode
  onClick: () => void
}

export function MainMenuScreenOption({
  title,
  description,
  icon,
  onClick
}: MainMenuScreenOptionProps) {
  return (
    <Button
      type="button"
      className="main-menu-screen-option"
      onClick={onClick}
    >
      <span className="main-menu-screen-option-copy">
        <strong>{title}</strong>
        <span>{description}</span>
      </span>
      <span className="main-menu-screen-option-icon">{icon}</span>
    </Button>
  )
}
