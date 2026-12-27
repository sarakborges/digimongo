import type {
  CaptureMotionState,
  CaptureMovementBoundary
} from './captureMotion.type'
import { reflectCaptureMotionAtBoundaries } from './reflectCaptureMotionAtBoundaries.helper'

export function moveCurvedCaptureTarget(
  motion: CaptureMotionState,
  speed: number,
  deltaSeconds: number
): CaptureMovementBoundary {
  const steering = 1 - Math.exp(-4 * deltaSeconds)

  motion.velocityX +=
    (motion.targetVelocityX - motion.velocityX) * steering
  motion.velocityY +=
    (motion.targetVelocityY - motion.velocityY) * steering
  motion.x += motion.velocityX * speed * deltaSeconds
  motion.y += motion.velocityY * speed * deltaSeconds

  return reflectCaptureMotionAtBoundaries(motion)
}
