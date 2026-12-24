import type { RefObject } from 'react'

import type { DigimonMovementPattern } from '../../../../Types'
import { DigimonArtwork } from '../DigimonArtwork'

import './CaptureScreenTarget.style.css'

type CaptureScreenTargetProps = {
  targetRef: RefObject<HTMLDivElement | null>
  width: number
  height: number
  movementPatterns: DigimonMovementPattern[]
  image?: string
}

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
      className={
        movementPatterns.includes('echoing')
          ? 'capture-screen-target capture-screen-target-echoing'
          : 'capture-screen-target'
      }
      style={{ width: `${width}px`, height: `${height}px` }}
      aria-hidden="true"
    >
      <DigimonArtwork src={image} alt="" draggable={false} />
    </div>
  )
}
