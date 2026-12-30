import { getTexts } from '@/Helpers/Language'

import '@/Components/Main/Game/CaptureScreenArena/CaptureScreenArena.style.css'
import type { CaptureScreenArenaProps } from '@/Components/Main/Game/CaptureScreenArena/CaptureScreenArena.type'
import { CaptureScreenFeedback } from '@/Components/Main/Game/CaptureScreenFeedback'
import { CaptureScreenTarget } from '@/Components/Main/Game/CaptureScreenTarget'

export function CaptureScreenArena({
  arenaRef,
  targetRef,
  feedback,
  species,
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
          width={species.capture.hitboxWidth}
          height={species.capture.hitboxHeight}
          movementPatterns={species.capture.movementPatterns}
          image={species.image}
        />
      </div>
    </>
  )
}
