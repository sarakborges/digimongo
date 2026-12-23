import type { CaptureMotionState } from './captureMotion.type'
import { reflectCaptureMotionAtBoundaries } from './reflectCaptureMotionAtBoundaries.helper'

export function moveCaptureTarget(
  motion: CaptureMotionState,
  deltaSeconds: number
) {
  if (motion.velocityX === 0 && motion.velocityY === 0) return

  if (motion.pauseRemaining > 0) {
    motion.pauseRemaining = Math.max(0, motion.pauseRemaining - deltaSeconds)
    return
  }

  const availableWidth = motion.maximumX - motion.minimumX
  const availableHeight = motion.maximumY - motion.minimumY
  const shortestAxis = Math.max(1, Math.min(availableWidth, availableHeight))
  const speed = (shortestAxis * motion.speed) / 100

  motion.x += motion.velocityX * speed * deltaSeconds
  motion.y += motion.velocityY * speed * deltaSeconds
  reflectCaptureMotionAtBoundaries(motion)
}
