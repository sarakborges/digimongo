import type { DigimonMovementTrajectory } from '../../../Types'
import type {
  CaptureMotionState,
  CaptureMovementBoundary
} from './captureMotion.type'
import { setCaptureMovementWaypoint } from './setCaptureMovementWaypoint.helper'

export function moveUnpredictableCaptureTarget(
  motion: CaptureMotionState,
  speed: number,
  deltaSeconds: number,
  trajectory: DigimonMovementTrajectory
): CaptureMovementBoundary {
  const deltaX = motion.waypointX - motion.x
  const deltaY = motion.waypointY - motion.y
  const distance = Math.hypot(deltaX, deltaY)
  const step = speed * deltaSeconds

  if (distance <= step || distance === 0) {
    motion.x = motion.waypointX
    motion.y = motion.waypointY
    if (motion.currentPattern) {
      setCaptureMovementWaypoint(motion, motion.currentPattern)
    }
    return { hitX: false, hitY: false }
  }

  const desiredVelocityX = deltaX / distance
  const desiredVelocityY = deltaY / distance

  if (trajectory === 'curved') {
    const steering = 1 - Math.exp(-4 * deltaSeconds)
    motion.velocityX += (desiredVelocityX - motion.velocityX) * steering
    motion.velocityY += (desiredVelocityY - motion.velocityY) * steering
  } else {
    motion.velocityX = desiredVelocityX
    motion.velocityY = desiredVelocityY
  }

  motion.x = Math.min(
    motion.maximumX,
    Math.max(motion.minimumX, motion.x + motion.velocityX * step)
  )
  motion.y = Math.min(
    motion.maximumY,
    Math.max(motion.minimumY, motion.y + motion.velocityY * step)
  )

  return { hitX: false, hitY: false }
}
