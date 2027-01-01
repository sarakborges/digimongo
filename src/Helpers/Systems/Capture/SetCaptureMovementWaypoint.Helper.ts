import type { CaptureMotionState } from './CaptureMotion.Type'
import { getRandomBetween } from './GetRandomBetween.Helper'

import type { DigimonMovementPattern } from '@/Types/Index'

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
