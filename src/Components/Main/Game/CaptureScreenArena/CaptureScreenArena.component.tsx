import type { PointerEventHandler, RefObject } from 'react'

import { DigimonArtwork } from '../DigimonArtwork'

import './CaptureScreenArena.style.css'

type CaptureFeedback = {
  id: number
  type: 'success' | 'error'
}

type CaptureScreenArenaProps = {
  arenaRef: RefObject<HTMLDivElement | null>
  targetRef: RefObject<HTMLDivElement | null>
  feedback: CaptureFeedback | null
  hitboxWidth: number
  hitboxHeight: number
  image: string
  onPointerDown: PointerEventHandler<HTMLDivElement>
}

export function CaptureScreenArena({
  arenaRef,
  targetRef,
  feedback,
  hitboxWidth,
  hitboxHeight,
  image,
  onPointerDown
}: CaptureScreenArenaProps) {
  return (
    <>
      {feedback && (
        <div
          key={feedback.id}
          className={`capture-screen-feedback capture-screen-feedback-${feedback.type}`}
          aria-hidden="true"
        />
      )}
      <div
        ref={arenaRef}
        className="capture-screen-arena"
        role="group"
        onPointerDown={onPointerDown}
      >
        <div className="capture-screen-arena-grid" aria-hidden="true" />
        <div
          ref={targetRef}
          className="capture-screen-target"
          style={{
            width: `${hitboxWidth}px`,
            height: `${hitboxHeight}px`
          }}
          aria-hidden="true"
        >
          <DigimonArtwork src={image} alt="" draggable={false} />
        </div>
      </div>
    </>
  )
}
