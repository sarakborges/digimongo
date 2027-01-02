import '@/Components/Atoms/ScreenBackdrop/ScreenBackdrop.Style.css'
import type { ScreenBackdropProps } from '@/Components/Atoms/ScreenBackdrop/ScreenBackdrop.Type'

export function ScreenBackdrop({ pattern = 'grid' }: ScreenBackdropProps) {
  return (
    <div
      className="screen-backdrop"
      data-pattern={pattern}
      aria-hidden="true"
    />
  )
}
