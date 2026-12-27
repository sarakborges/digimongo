import { Button } from '@/DesignSystem/Button'

import '@/Components/Main/Game/MainMenuScreenOption/MainMenuScreenOption.style.css'
import type { MainMenuScreenOptionProps } from '@/Components/Main/Game/MainMenuScreenOption/MainMenuScreenOption.type'

export function MainMenuScreenOption({
  title,
  description,
  icon,
  onClick
}: MainMenuScreenOptionProps) {
  return (
    <Button type="button" variant="menu-option" onClick={onClick}>
      <span className="main-menu-screen-option-icon">{icon}</span>
      <span className="main-menu-screen-option-copy">
        <strong data-slot="title">{title}</strong>
        <span data-slot="description">{description}</span>
      </span>
    </Button>
  )
}
