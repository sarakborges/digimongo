import type {
  CaptureMotionState,
  CaptureMovementBoundary
} from './CaptureMotion.type'

export function reflectCaptureMotionAtBoundaries(
  motion: CaptureMotionState
): CaptureMovementBoundary {
  const boundary = { hitX: false, hitY: false }

  if (motion.x <= motion.minimumX) {
    motion.x = motion.minimumX
    motion.velocityX = Math.abs(motion.velocityX)
    motion.targetVelocityX = motion.velocityX
    boundary.hitX = true
  } else if (motion.x >= motion.maximumX) {
    motion.x = motion.maximumX
    motion.velocityX = -Math.abs(motion.velocityX)
    motion.targetVelocityX = motion.velocityX
    boundary.hitX = true
  }

  if (motion.y <= motion.minimumY) {
    motion.y = motion.minimumY
    motion.velocityY = Math.abs(motion.velocityY)
    motion.targetVelocityY = motion.velocityY
    boundary.hitY = true
  } else if (motion.y >= motion.maximumY) {
    motion.y = motion.maximumY
    motion.velocityY = -Math.abs(motion.velocityY)
    motion.targetVelocityY = motion.velocityY
    boundary.hitY = true
  }

  return boundary
}
