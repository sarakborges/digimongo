import type { PointerEventHandler, RefObject } from 'react'

import type { DigimonMovementPattern } from '../../../../Types'
import { CaptureScreenFeedback } from '../CaptureScreenFeedback'
import { CaptureScreenTarget } from '../CaptureScreenTarget'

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
        <CaptureScreenTarget
          targetRef={targetRef}
          width={hitboxWidth}
          height={hitboxHeight}
          movementPattern={movementPattern}
          image={image}
        />
      </div>
    </>
  )
}
