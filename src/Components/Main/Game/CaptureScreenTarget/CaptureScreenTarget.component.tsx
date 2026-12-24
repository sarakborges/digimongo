import type { CaptureScreenTargetProps } from './CaptureScreenTarget.type'

import { DigimonArtwork } from '../DigimonArtwork'

import './CaptureScreenTarget.style.css'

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
      <DigimonArtwork src={image} alt="" draggable={false} />
    </div>
  )
}
