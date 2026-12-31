import '@/Components/molecules/CaptureTarget/CaptureTarget.style.css'
import type { CaptureTargetProps } from '@/Components/molecules/CaptureTarget/CaptureTarget.type'
import { DigimonArtwork } from '@/Components/atoms/DigimonArtwork'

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
