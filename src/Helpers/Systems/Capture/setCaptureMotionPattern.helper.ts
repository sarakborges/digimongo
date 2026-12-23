import type { DigimonMovementPattern } from '../../../Types'
import { DIAGONAL_COMPONENT } from './captureMotion.constants'
import type { CaptureMotionState } from './captureMotion.type'

function getRandomDirection() {
  return Math.random() < 0.5 ? -1 : 1
}

export function setCaptureMotionPattern(
  motion: CaptureMotionState,
  pattern: DigimonMovementPattern
) {
  switch (pattern) {
    case 'horizontal':
      motion.velocityX = getRandomDirection()
      motion.velocityY = 0
      break
    case 'vertical':
      motion.velocityX = 0
      motion.velocityY = getRandomDirection()
      break
    case 'diagonal':
      motion.velocityX = getRandomDirection() * DIAGONAL_COMPONENT
      motion.velocityY = getRandomDirection() * DIAGONAL_COMPONENT
      break
    case 'echoing':
      motion.velocityX = 0
      motion.velocityY = 0
      break
  }
}
