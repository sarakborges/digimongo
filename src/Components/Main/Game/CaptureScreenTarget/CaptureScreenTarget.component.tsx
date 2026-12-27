import { DigimonArtwork } from '@/Components/Main/Game/DigimonArtwork'
import type { CaptureScreenTargetProps } from '@/Components/Main/Game/CaptureScreenTarget/CaptureScreenTarget.type'

import '@/Components/Main/Game/CaptureScreenTarget/CaptureScreenTarget.style.css'

export function CaptureScreenTarget({
  targetRef,
  width,
  height,
  movementPatterns,
  image
}: CaptureScreenTargetProps) {
  return (
    <div
      ref={targetRef}
      className="capture-screen-target"
      data-motion={movementPatterns.includes('echoing') ? 'echoing' : 'normal'}
      style={{ width: `${width}px`, height: `${height}px` }}
      aria-hidden="true"
    >
      <DigimonArtwork
        className="capture-screen-target-artwork"
        src={image}
        alt=""
        draggable={false}
      />
    </div>
  )
}
