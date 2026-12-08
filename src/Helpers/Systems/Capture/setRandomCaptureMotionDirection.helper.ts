import type { CaptureMotionState } from './captureMotion.type'

export function setRandomCaptureMotionDirection(motion: CaptureMotionState) {
  const angle = Math.random() * Math.PI * 2
  motion.velocityX = Math.cos(angle)
  motion.velocityY = Math.sin(angle)
}
