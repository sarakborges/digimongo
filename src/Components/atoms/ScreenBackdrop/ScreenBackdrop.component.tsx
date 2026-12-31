import '@/Components/atoms/ScreenBackdrop/ScreenBackdrop.style.css'
import type { ScreenBackdropProps } from '@/Components/atoms/ScreenBackdrop/ScreenBackdrop.type'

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
