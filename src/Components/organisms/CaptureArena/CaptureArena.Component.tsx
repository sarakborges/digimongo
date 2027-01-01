import { getTexts } from '@/Helpers/Language'

import '@/Components/organisms/CaptureArena/CaptureArena.Style.css'
import type { CaptureArenaProps } from '@/Components/organisms/CaptureArena/CaptureArena.Type'
import { CaptureFeedback } from '@/Components/molecules/CaptureFeedback/Index'
import { CaptureTarget } from '@/Components/molecules/CaptureTarget/Index'

export function CaptureArena({
  arenaRef,
  targetRef,
  feedback,
  species,
  onPointerDown
}: CaptureArenaProps) {
  return (
    <>
      {feedback && (
        <CaptureFeedback id={feedback.id} type={feedback.type} />
      )}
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
