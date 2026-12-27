import type { DigimonCaptureSettings } from '../../../Types'
import type { CaptureMotionState } from './captureMotion.type'
import { getRandomCaptureMovementPattern } from './getRandomCaptureMovementPattern.helper'
import { setCaptureMotionPattern } from './setCaptureMotionPattern.helper'
import { setCaptureMovementWaypoint } from './setCaptureMovementWaypoint.helper'

type UpdateCaptureMovementBoundsProps = {
  motion: CaptureMotionState
  settings: DigimonCaptureSettings
  arenaWidth: number
  arenaHeight: number
  movementFrequency: number
}

export function updateCaptureMovementBounds({
  motion,
  settings,
  arenaWidth,
  arenaHeight,
  movementFrequency
}: UpdateCaptureMovementBoundsProps) {
  const halfWidth = settings.hitboxWidth / 2
  const halfHeight = settings.hitboxHeight / 2

  motion.minimumX =
    arenaWidth >= settings.hitboxWidth ? halfWidth : arenaWidth / 2
  motion.maximumX =
    arenaWidth >= settings.hitboxWidth ? arenaWidth - halfWidth : arenaWidth / 2
  motion.minimumY =
    arenaHeight >= settings.hitboxHeight ? halfHeight : arenaHeight / 2
  motion.maximumY =
    arenaHeight >= settings.hitboxHeight
      ? arenaHeight - halfHeight
      : arenaHeight / 2

  if (!motion.initialized) {
    motion.x = (motion.minimumX + motion.maximumX) / 2
    motion.y = (motion.minimumY + motion.maximumY) / 2

    const pattern = getRandomCaptureMovementPattern(settings.movementPatterns)
    if (pattern) {
      const trajectory =
        settings.movementTrajectory ??
        (settings.movementBehavior === 'unpredictable' ? 'curved' : 'linear')
      setCaptureMotionPattern(motion, pattern, undefined, trajectory)
      if (settings.movementBehavior === 'unpredictable') {
        setCaptureMovementWaypoint(motion, pattern)
      }
    } else {
      motion.velocityX = 0
      motion.velocityY = 0
      motion.targetVelocityX = 0
      motion.targetVelocityY = 0
    }

    motion.nextBehaviorChange = movementFrequency
    motion.initialized = true
    return
  }

  motion.x = Math.min(motion.maximumX, Math.max(motion.minimumX, motion.x))
  motion.y = Math.min(motion.maximumY, Math.max(motion.minimumY, motion.y))
  motion.waypointX = Math.min(
    motion.maximumX,
    Math.max(motion.minimumX, motion.waypointX)
  )
  motion.waypointY = Math.min(
    motion.maximumY,
    Math.max(motion.minimumY, motion.waypointY)
  )
}
