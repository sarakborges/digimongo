import { Button } from '../../../../DesignSystem/Button'
import type { MainMenuScreenOptionProps } from './MainMenuScreenOption.type'

import './MainMenuScreenOption.style.css'

export function MainMenuScreenOption({
  title,
  description,
  icon,
  onClick
}: MainMenuScreenOptionProps) {
  return (
    <Button
      type="button"
      variant="ghost"
      data-control="main-menu-option"
      onClick={onClick}
    >
      <span className="main-menu-screen-option-icon">{icon}</span>
      <span className="main-menu-screen-option-copy">
        <strong>{title}</strong>
        <span>{description}</span>
      </span>
    </Button>
  )
}
