import type { CaptureMotionState } from './captureMotion.type'

export function reflectCaptureMotionAtBoundaries(motion: CaptureMotionState) {
  if (motion.x <= motion.minimumX) {
    motion.x = motion.minimumX
    motion.velocityX = Math.abs(motion.velocityX)
  } else if (motion.x >= motion.maximumX) {
    motion.x = motion.maximumX
    motion.velocityX = -Math.abs(motion.velocityX)
  }

  if (motion.y <= motion.minimumY) {
    motion.y = motion.minimumY
    motion.velocityY = Math.abs(motion.velocityY)
  } else if (motion.y >= motion.maximumY) {
    motion.y = motion.maximumY
    motion.velocityY = -Math.abs(motion.velocityY)
  }
}
