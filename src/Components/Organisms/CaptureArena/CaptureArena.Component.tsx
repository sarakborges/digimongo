import type { CaptureArenaProps } from './CaptureArena.Type'

import { getTexts } from '@/Helpers/Language/Index'

import { CaptureFeedback } from '@/Components/Molecules/CaptureFeedback/Index'
import { CaptureTarget } from '@/Components/Molecules/CaptureTarget/Index'

import './CaptureArena.Style.css'

export function CaptureArena({
  arenaRef,
  targetRef,
  feedback,
  species,
  onPointerDown
}: CaptureArenaProps) {
  return (
    <>
      {feedback && <CaptureFeedback id={feedback.id} type={feedback.type} />}
      <div
        ref={arenaRef}
        className="capture-screen-arena"
        role="group"
        aria-label={getTexts('GAME_CAPTURE_ARENA_LABEL')}
        onPointerDown={onPointerDown}
      >
        <div className="capture-screen-arena-grid" aria-hidden="true" />
        <CaptureTarget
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
