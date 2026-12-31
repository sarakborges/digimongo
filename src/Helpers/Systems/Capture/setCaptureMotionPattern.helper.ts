import type {
  DigimonMovementPattern,
  DigimonMovementTrajectory
} from '../../../Types'
import type {
  CaptureMotionState,
  CaptureMovementBoundary
} from './CaptureMotion.type'
import { getRandomBetween } from './getRandomBetween.helper'

const DIAGONAL_COMPONENT = Math.SQRT1_2

export function setCaptureMotionPattern(
  motion: CaptureMotionState,
  pattern: DigimonMovementPattern,
  boundary?: CaptureMovementBoundary,
  trajectory: DigimonMovementTrajectory = 'linear'
) {
  motion.currentPattern = pattern
  const directionX = boundary?.hitX
    ? motion.x <= motion.minimumX
      ? 1
      : motion.x >= motion.maximumX
        ? -1
        : Math.random() < 0.5
          ? -1
          : 1
    : Math.random() < 0.5
      ? -1
      : 1
  const directionY = boundary?.hitY
    ? motion.y <= motion.minimumY
      ? 1
      : motion.y >= motion.maximumY
        ? -1
        : Math.random() < 0.5
          ? -1
          : 1
    : Math.random() < 0.5
      ? -1
      : 1

  let targetVelocityX = 0
  let targetVelocityY = 0

  switch (pattern) {
    case 'horizontal':
      targetVelocityX = directionX
      break
    case 'vertical':
      targetVelocityY = directionY
      break
    case 'diagonal':
      targetVelocityX =
        directionX *
        (trajectory === 'curved'
          ? getRandomBetween(0.45, 1)
          : DIAGONAL_COMPONENT)
      targetVelocityY =
        directionY *
        (trajectory === 'curved'
          ? getRandomBetween(0.45, 1)
          : DIAGONAL_COMPONENT)
      break
    case 'echoing':
      break
  }

  motion.targetVelocityX = targetVelocityX
  motion.targetVelocityY = targetVelocityY

  if (trajectory === 'linear') {
    motion.velocityX = targetVelocityX
    motion.velocityY = targetVelocityY
  }
}
