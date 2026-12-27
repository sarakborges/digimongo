import type {
  DigimonCaptureSettings,
  DigimonMovementTrajectory
} from '../../../Types'
import type {
  CaptureMotionState,
  CaptureMovementBoundary
} from './captureMotion.type'
import { moveCurvedCaptureTarget } from './moveCurvedCaptureTarget.helper'
import { moveUnpredictableCaptureTarget } from './moveUnpredictableCaptureTarget.helper'
import { reflectCaptureMotionAtBoundaries } from './reflectCaptureMotionAtBoundaries.helper'

export function moveCaptureTarget(
  motion: CaptureMotionState,
  settings: DigimonCaptureSettings,
  deltaSeconds: number
): CaptureMovementBoundary {
  if (motion.pauseRemaining > 0) {
    motion.pauseRemaining = Math.max(0, motion.pauseRemaining - deltaSeconds)
    return { hitX: false, hitY: false }
  }

  const availableWidth = motion.maximumX - motion.minimumX
  const availableHeight = motion.maximumY - motion.minimumY
  const shortestAxis = Math.max(1, Math.min(availableWidth, availableHeight))
  const speed = (shortestAxis * motion.speed) / 100
  const trajectory: DigimonMovementTrajectory =
    settings.movementTrajectory ??
    (settings.movementBehavior === 'unpredictable' ? 'curved' : 'linear')

  if (settings.movementBehavior === 'unpredictable') {
    if (!motion.currentPattern) return { hitX: false, hitY: false }
    return moveUnpredictableCaptureTarget(
      motion,
      speed,
      deltaSeconds,
      trajectory
    )
  }

  if (trajectory === 'curved') {
    return moveCurvedCaptureTarget(motion, speed, deltaSeconds)
  }

  if (motion.velocityX === 0 && motion.velocityY === 0) {
    return { hitX: false, hitY: false }
  }

  motion.x += motion.velocityX * speed * deltaSeconds
  motion.y += motion.velocityY * speed * deltaSeconds
  return reflectCaptureMotionAtBoundaries(motion)
}
