import type { DigimonCaptureSettings } from '../../../Types'
import { getRandomBetween } from './getRandomBetween.helper'
import { getRandomCaptureMovementPattern } from './getRandomCaptureMovementPattern.helper'
import { setCaptureMotionPattern } from './setCaptureMotionPattern.helper'
import type { CaptureMotionState } from './captureMotion.type'

export function updateCaptureMovementBehavior(
  motion: CaptureMotionState,
  settings: DigimonCaptureSettings,
  elapsed: number,
  movementFrequency: number
) {
  const patterns = settings.movementPatterns.filter(
    pattern => pattern !== 'echoing'
  )
  if (!patterns.length || elapsed < motion.nextBehaviorChange) return

  if (patterns.length > 1) {
    const pattern = getRandomCaptureMovementPattern(patterns)
    if (pattern) setCaptureMotionPattern(motion, pattern)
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
