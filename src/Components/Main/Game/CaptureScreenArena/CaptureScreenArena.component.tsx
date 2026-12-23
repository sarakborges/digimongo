import type { PointerEventHandler, RefObject } from 'react'

import type { DigimonMovementPattern } from '../../../../Types'

import { CaptureScreenFeedback } from '../CaptureScreenFeedback'
import { DigimonArtwork } from '../DigimonArtwork'

import { getTexts } from '../../../../Helpers/Language'

import './CaptureScreenArena.style.css'

type CaptureScreenArenaProps = {
  arenaRef: RefObject<HTMLDivElement | null>
  targetRef: RefObject<HTMLDivElement | null>
  feedback: { id: number; type: 'success' | 'error' } | null
  hitboxWidth: number
  hitboxHeight: number
  movementPattern: DigimonMovementPattern
  image?: string
  onPointerDown: PointerEventHandler<HTMLDivElement>
}

export function CaptureScreenArena({
  arenaRef,
  targetRef,
  feedback,
  hitboxWidth,
  hitboxHeight,
  movementPattern,
  image,
  onPointerDown
}: CaptureScreenArenaProps) {
  return (
    <>
      {feedback && (
        <CaptureScreenFeedback id={feedback.id} type={feedback.type} />
      )}
      <div
        ref={arenaRef}
        className="capture-screen-arena"
        role="group"
        aria-label={getTexts('GAME_CAPTURE_ARENA_LABEL')}
        onPointerDown={onPointerDown}
      >
        <div className="capture-screen-arena-grid" aria-hidden="true" />
        <div
          ref={targetRef}
          className={
            movementPattern === 'echoing'
              ? 'capture-screen-target capture-screen-target-echoing'
              : 'capture-screen-target'
          }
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
