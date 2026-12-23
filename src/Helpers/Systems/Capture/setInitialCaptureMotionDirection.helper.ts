import { DIAGONAL_COMPONENT, MIXED_DIRECTIONS } from './captureMotion.constants'
import type {
  CaptureMotionPattern,
  CaptureMotionState
} from './captureMotion.type'
import { setRandomCaptureMotionDirection } from './setRandomCaptureMotionDirection.helper'

export function setInitialCaptureMotionDirection(
  motion: CaptureMotionState,
  pattern: CaptureMotionPattern
) {
  switch (pattern) {
    case 'horizontal':
      motion.velocityX = -1
      motion.velocityY = 0
      break
    case 'vertical':
      motion.velocityX = 0
      motion.velocityY = -1
      break
    case 'diagonal':
      motion.velocityX = -DIAGONAL_COMPONENT
      motion.velocityY = -DIAGONAL_COMPONENT
      break
    case 'mixed': {
      const direction =
        MIXED_DIRECTIONS[Math.floor(Math.random() * MIXED_DIRECTIONS.length)]
      motion.velocityX = direction.x
      motion.velocityY = direction.y
      break
    }
    case 'chaotic':
      setRandomCaptureMotionDirection(motion)
      break
    case 'unpredictable':
    case 'stationary':
    case 'echoing':
      motion.velocityX = 0
      motion.velocityY = 0
      break
  }
}
