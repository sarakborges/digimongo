import type { ScreenBackdropProps } from './ScreenBackdrop.Type'

import './ScreenBackdrop.Style.css'

export function ScreenBackdrop({ pattern = 'grid' }: ScreenBackdropProps) {
  return (
    <div
      className="screen-backdrop"
      data-pattern={pattern}
      aria-hidden="true"
    />
  )
}
