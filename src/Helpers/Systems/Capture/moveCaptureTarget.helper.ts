import type { DigimonCaptureSettings } from '../../../Types'
import type {
  CaptureMotionState,
  CaptureMovementBoundary
} from './captureMotion.type'
import { reflectCaptureMotionAtBoundaries } from './reflectCaptureMotionAtBoundaries.helper'
import { setCaptureMovementWaypoint } from './setCaptureMovementWaypoint.helper'

function moveUnpredictably(
  motion: CaptureMotionState,
  speed: number,
  deltaSeconds: number
): CaptureMovementBoundary {
  const deltaX = motion.waypointX - motion.x
  const deltaY = motion.waypointY - motion.y
  const distance = Math.hypot(deltaX, deltaY)
  const step = speed * deltaSeconds

  if (distance <= step || distance === 0) {
    motion.x = motion.waypointX
    motion.y = motion.waypointY
    if (motion.currentPattern) {
      setCaptureMovementWaypoint(motion, motion.currentPattern)
    }
    return { hitX: false, hitY: false }
  }

  const steering = Math.min(1, deltaSeconds * 4)
  motion.velocityX += (deltaX / distance - motion.velocityX) * steering
  motion.velocityY += (deltaY / distance - motion.velocityY) * steering
  const velocityLength = Math.hypot(motion.velocityX, motion.velocityY) || 1
  motion.velocityX /= velocityLength
  motion.velocityY /= velocityLength
  motion.x = Math.min(
    motion.maximumX,
    Math.max(motion.minimumX, motion.x + motion.velocityX * step)
  )
  motion.y = Math.min(
    motion.maximumY,
    Math.max(motion.minimumY, motion.y + motion.velocityY * step)
  )

  return { hitX: false, hitY: false }
}

export function moveCaptureTarget(
  motion: CaptureMotionState,
  settings: DigimonCaptureSettings,
  deltaSeconds: number
): CaptureMovementBoundary {
  if (motion.pauseRemaining > 0) {
    motion.pauseRemaining = Math.max(0, motion.pauseRemaining - deltaSeconds)
    return { hitX: false, hitY: false }
  }

  const availableWidth = motion.maximumX - motion.minimumX
  const availableHeight = motion.maximumY - motion.minimumY
  const shortestAxis = Math.max(1, Math.min(availableWidth, availableHeight))
  const speed = (shortestAxis * motion.speed) / 100

  if (settings.movementBehavior === 'unpredictable') {
    if (!motion.currentPattern) return { hitX: false, hitY: false }
    return moveUnpredictably(motion, speed, deltaSeconds)
  }

  if (motion.velocityX === 0 && motion.velocityY === 0) {
    return { hitX: false, hitY: false }
  }

  motion.x += motion.velocityX * speed * deltaSeconds
  motion.y += motion.velocityY * speed * deltaSeconds
  return reflectCaptureMotionAtBoundaries(motion)
}
