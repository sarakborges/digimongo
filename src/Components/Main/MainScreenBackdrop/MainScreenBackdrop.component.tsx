import type { MainScreenBackdropProps } from '@/Components/Main/MainScreenBackdrop/MainScreenBackdrop.type'

import '@/Components/Main/MainScreenBackdrop/MainScreenBackdrop.style.css'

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
