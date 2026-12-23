import type { DigimonCaptureSettings } from '../../../Types'
import type {
  CaptureMotionState,
  CaptureMovementBoundary
} from './captureMotion.type'
import { getRandomBetween } from './getRandomBetween.helper'
import { getRandomCaptureMovementPattern } from './getRandomCaptureMovementPattern.helper'
import { setCaptureMotionPattern } from './setCaptureMotionPattern.helper'
import { setCaptureMovementWaypoint } from './setCaptureMovementWaypoint.helper'

function shouldChangeMovement(
  behavior: DigimonCaptureSettings['movementBehavior'],
  elapsed: number,
  nextChange: number,
  boundary: CaptureMovementBoundary
) {
  if (behavior === 'boundary' || !behavior) {
    return boundary.hitX || boundary.hitY
  }

  return elapsed >= nextChange
}

function updateMovementSpeed(
  motion: CaptureMotionState,
  settings: DigimonCaptureSettings
) {
  const range = settings.movementSpeedRange
  motion.speed = range
    ? getRandomBetween(
        Math.min(range.min, range.max),
        Math.max(range.min, range.max)
      )
    : settings.movementSpeed
}

function applyMovementPause(
  motion: CaptureMotionState,
  settings: DigimonCaptureSettings
) {
  const range = settings.movementPauseDuration
  if (!range || Math.random() >= 0.22) return

  motion.pauseRemaining = getRandomBetween(
    Math.min(range.min, range.max),
    Math.max(range.min, range.max)
  )
}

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
  if (
    !patterns.length ||
    !shouldChangeMovement(
      behavior,
      elapsed,
      motion.nextBehaviorChange,
      boundary
    )
  ) {
    return
  }

  const pattern = getRandomCaptureMovementPattern(
    patterns,
    motion.currentPattern
  )
  if (!pattern) return

  if (behavior === 'unpredictable') {
    motion.currentPattern = pattern
    setCaptureMovementWaypoint(motion, pattern)
  } else {
    setCaptureMotionPattern(motion, pattern, boundary)
  }

  updateMovementSpeed(motion, settings)
  applyMovementPause(motion, settings)
  motion.nextBehaviorChange = elapsed + movementFrequency
}
