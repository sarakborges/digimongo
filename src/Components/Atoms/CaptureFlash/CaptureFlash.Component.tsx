import '@/Components/Atoms/CaptureFlash/CaptureFlash.Style.css'
import type { CaptureFlashProps } from '@/Components/Atoms/CaptureFlash/CaptureFlash.Type'

export function CaptureFlash({ onAnimationEnd }: CaptureFlashProps) {
  return (
    <div
      className="game-capture-transition"
      aria-hidden="true"
      onAnimationEnd={onAnimationEnd}
    />
  )
}
