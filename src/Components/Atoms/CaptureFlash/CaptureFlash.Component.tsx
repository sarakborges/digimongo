import type { CaptureFlashProps } from './CaptureFlash.Type'

import './CaptureFlash.Style.css'

export function CaptureFlash({ onAnimationEnd }: CaptureFlashProps) {
  return (
    <div
      className="game-capture-transition"
      aria-hidden="true"
      onAnimationEnd={onAnimationEnd}
    />
  )
}
