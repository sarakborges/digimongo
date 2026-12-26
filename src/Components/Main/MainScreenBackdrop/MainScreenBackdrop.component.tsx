import type { MainScreenBackdropProps } from './MainScreenBackdrop.type'

import './MainScreenBackdrop.style.css'

export function MainScreenBackdrop({
  pattern = 'grid'
}: MainScreenBackdropProps) {
  return (
    <div
      className="main-screen-backdrop"
      data-pattern={pattern}
      aria-hidden="true"
    />
  )
}
