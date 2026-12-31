import '@/Components/Main/ScreenBackdrop/ScreenBackdrop.style.css'
import type { ScreenBackdropProps } from '@/Components/Main/ScreenBackdrop/ScreenBackdrop.type'

export function ScreenBackdrop({
  pattern = 'grid'
}: ScreenBackdropProps) {
  return (
    <div
      className="screen-backdrop"
      data-pattern={pattern}
      aria-hidden="true"
    />
  )
}
