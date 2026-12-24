import type { DigimonMovementPattern } from '../../../Types'
import type { CaptureMotionState } from './captureMotion.type'
import { getRandomBetween } from './getRandomBetween.helper'

export function setCaptureMovementWaypoint(
  motion: CaptureMotionState,
  pattern: DigimonMovementPattern
) {
  if (pattern === 'horizontal' || pattern === 'diagonal') {
    motion.waypointX = getRandomBetween(motion.minimumX, motion.maximumX)
  }

  if (pattern === 'vertical' || pattern === 'diagonal') {
    motion.waypointY = getRandomBetween(motion.minimumY, motion.maximumY)
  }

  if (pattern === 'horizontal') motion.waypointY = motion.y
  if (pattern === 'vertical') motion.waypointX = motion.x
}
