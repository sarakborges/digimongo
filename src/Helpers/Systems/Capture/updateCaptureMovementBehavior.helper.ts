import type { DigimonCaptureSettings } from '../../../Types'
import { MIXED_DIRECTIONS } from './captureMotion.constants'
import type { CaptureMotionState } from './captureMotion.type'
import { getRandomBetween } from './getRandomBetween.helper'
import { setCaptureMotionWaypoint } from './setCaptureMotionWaypoint.helper'
import { setRandomCaptureMotionDirection } from './setRandomCaptureMotionDirection.helper'

export function updateCaptureMovementBehavior(
  motion: CaptureMotionState,
  settings: DigimonCaptureSettings,
  elapsed: number,
  movementFrequency: number
) {
  const dynamic =
    settings.movementPattern === 'mixed' ||
    settings.movementPattern === 'chaotic' ||
    settings.movementPattern === 'unpredictable'
  if (elapsed < motion.nextBehaviorChange || !dynamic) return

  if (settings.movementPattern === 'mixed') {
    const direction =
      MIXED_DIRECTIONS[Math.floor(Math.random() * MIXED_DIRECTIONS.length)]
    motion.velocityX = direction.x
    motion.velocityY = direction.y
  } else if (settings.movementPattern === 'chaotic') {
    setRandomCaptureMotionDirection(motion)
  } else if (settings.movementPattern === 'unpredictable') {
    setCaptureMotionWaypoint(motion)
  }

  const speedRange = settings.movementSpeedRange
  motion.speed = speedRange
    ? getRandomBetween(
        Math.min(speedRange.min, speedRange.max),
        Math.max(speedRange.min, speedRange.max)
      )
    : settings.movementSpeed

  const pauseRange = settings.movementPauseDuration
  if (pauseRange && Math.random() < 0.22) {
    motion.pauseRemaining = getRandomBetween(
      Math.min(pauseRange.min, pauseRange.max),
      Math.max(pauseRange.min, pauseRange.max)
    )
  }

  motion.nextBehaviorChange = elapsed + movementFrequency
}
