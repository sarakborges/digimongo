import type { DigimonCaptureSettings } from '../../../Types'
import type {
  CaptureMotionState,
  CaptureMovementBoundary
} from './captureMotion.type'
import { getRandomBetween } from './getRandomBetween.helper'
import { getRandomCaptureMovementPattern } from './getRandomCaptureMovementPattern.helper'
import { setCaptureMotionPattern } from './setCaptureMotionPattern.helper'
import { setCaptureMovementWaypoint } from './setCaptureMovementWaypoint.helper'

export function updateCaptureMovementBehavior(
  motion: CaptureMotionState,
  settings: DigimonCaptureSettings,
  elapsed: number,
  movementFrequency: number,
  boundary: CaptureMovementBoundary
) {
  const patterns = settings.movementPatterns.filter(
    (pattern) => pattern !== 'echoing'
  )
  const behavior = settings.movementBehavior ?? 'boundary'
  const shouldChange =
    behavior === 'boundary'
      ? boundary.hitX || boundary.hitY
      : elapsed >= motion.nextBehaviorChange

  if (!patterns.length || !shouldChange) return

  const pattern = getRandomCaptureMovementPattern(
    patterns,
    motion.currentPattern
  )
  if (!pattern) return

  if (behavior === 'unpredictable') {
    motion.currentPattern = pattern
    setCaptureMovementWaypoint(motion, pattern)
  } else {
    const trajectory =
      settings.movementTrajectory ?? 'linear'
    setCaptureMotionPattern(motion, pattern, boundary, trajectory)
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
