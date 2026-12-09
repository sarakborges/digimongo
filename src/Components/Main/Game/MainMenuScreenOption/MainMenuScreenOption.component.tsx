import { Button } from '../../../../DesignSystem/Button'

import './MainMenuScreenOption.style.css'

type MainMenuScreenOptionProps = {
  title: string
  description: string
  onClick: () => void
}

export function MainMenuScreenOption({
  title,
  description,
  onClick
}: MainMenuScreenOptionProps) {
  return (
    <Button type="button" className="main-menu-screen-option" onClick={onClick}>
      <span className="main-menu-screen-option-copy">
        <strong>{title}</strong>
        <span>{description}</span>
      </span>
    </Button>
  )
}
