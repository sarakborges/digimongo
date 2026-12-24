import type { DigimonMovementPattern } from '../../../Types'
import type {
  CaptureMotionState,
  CaptureMovementBoundary
} from './captureMotion.type'

const DIAGONAL_COMPONENT = Math.SQRT1_2

function getRandomDirection() {
  return Math.random() < 0.5 ? -1 : 1
}

function getInwardDirection(
  position: number,
  minimum: number,
  maximum: number,
  hitBoundary: boolean
) {
  if (!hitBoundary) return getRandomDirection()
  return position <= minimum
    ? 1
    : position >= maximum
      ? -1
      : getRandomDirection()
}

export function setCaptureMotionPattern(
  motion: CaptureMotionState,
  pattern: DigimonMovementPattern,
  boundary?: CaptureMovementBoundary
) {
  motion.currentPattern = pattern
  const directionX = getInwardDirection(
    motion.x,
    motion.minimumX,
    motion.maximumX,
    boundary?.hitX ?? false
  )
  const directionY = getInwardDirection(
    motion.y,
    motion.minimumY,
    motion.maximumY,
    boundary?.hitY ?? false
  )

  switch (pattern) {
    case 'horizontal':
      motion.velocityX = directionX
      motion.velocityY = 0
      break
    case 'vertical':
      motion.velocityX = 0
      motion.velocityY = directionY
      break
    case 'diagonal':
      motion.velocityX = directionX * DIAGONAL_COMPONENT
      motion.velocityY = directionY * DIAGONAL_COMPONENT
      break
    case 'echoing':
      motion.velocityX = 0
      motion.velocityY = 0
      break
  }
}
