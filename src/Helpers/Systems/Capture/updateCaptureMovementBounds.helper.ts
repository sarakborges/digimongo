import type { DigimonCaptureSettings } from '../../../Types'
import type { CaptureMotionState } from './captureMotion.type'
import { setCaptureMotionWaypoint } from './setCaptureMotionWaypoint.helper'
import { setInitialCaptureMotionDirection } from './setInitialCaptureMotionDirection.helper'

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
    const centerX = (motion.minimumX + motion.maximumX) / 2
    const centerY = (motion.minimumY + motion.maximumY) / 2

    switch (settings.movementPattern) {
      case 'horizontal':
        motion.x = motion.maximumX
        motion.y = centerY
        break
      case 'vertical':
        motion.x = centerX
        motion.y = motion.maximumY
        break
      case 'diagonal':
        motion.x = motion.maximumX
        motion.y = motion.maximumY
        break
      case 'stationary':
      case 'echoing':
      case 'mixed':
      case 'chaotic':
      case 'unpredictable':
        motion.x = centerX
        motion.y = centerY
        break
    }

    setInitialCaptureMotionDirection(motion, settings.movementPattern)
    setCaptureMotionWaypoint(motion)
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
