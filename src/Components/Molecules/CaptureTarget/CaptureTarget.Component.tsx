import type { CaptureTargetProps } from './CaptureTarget.Type'

import { DigimonArtwork } from '@/Components/Atoms/DigimonArtwork/Index'

import './CaptureTarget.Style.css'

export function CaptureTarget({
  targetRef,
  width,
  height,
  movementPatterns,
  image
}: CaptureTargetProps) {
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
