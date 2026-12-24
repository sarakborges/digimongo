import type { CaptureScreenArenaProps } from './CaptureScreenArena.type'

import { CaptureScreenFeedback } from '../CaptureScreenFeedback'
import { CaptureScreenTarget } from '../CaptureScreenTarget'

import { getTexts } from '../../../../Helpers/Language'

import './CaptureScreenArena.style.css'

export function CaptureScreenArena({
  arenaRef,
  targetRef,
  feedback,
  hitboxWidth,
  hitboxHeight,
  movementPatterns,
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
          movementPatterns={movementPatterns}
          image={image}
        />
      </div>
    </>
  )
}
