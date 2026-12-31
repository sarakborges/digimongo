import { Button } from '@/DesignSystem/Button'

import '@/Components/Main/Game/MenuOption/MenuOption.style.css'
import type { MenuOptionProps } from '@/Components/Main/Game/MenuOption/MenuOption.type'

export function MenuOption({
  title,
  description,
  icon,
  onClick
}: MenuOptionProps) {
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
