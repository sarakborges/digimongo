import '@/Components/Main/MainScreenBackdrop/MainScreenBackdrop.style.css'
import type { MainScreenBackdropProps } from '@/Components/Main/MainScreenBackdrop/MainScreenBackdrop.type'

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
