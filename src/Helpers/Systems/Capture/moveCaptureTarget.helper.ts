import type { DigimonCaptureSettings } from '../../../Types'
import type { CaptureMotionState } from './captureMotion.type'
import { reflectCaptureMotionAtBoundaries } from './reflectCaptureMotionAtBoundaries.helper'
import { setCaptureMotionWaypoint } from './setCaptureMotionWaypoint.helper'

function moveUnpredictably(
  motion: CaptureMotionState,
  speed: number,
  deltaSeconds: number
) {
  const deltaX = motion.waypointX - motion.x
  const deltaY = motion.waypointY - motion.y
  const distance = Math.hypot(deltaX, deltaY)
  const step = speed * deltaSeconds

  if (distance <= step || distance === 0) {
    motion.x = motion.waypointX
    motion.y = motion.waypointY
    setCaptureMotionWaypoint(motion)
    return
  }

  const steering = Math.min(1, deltaSeconds * 3)
  motion.velocityX += (deltaX / distance - motion.velocityX) * steering
  motion.velocityY += (deltaY / distance - motion.velocityY) * steering
  const velocityLength = Math.hypot(motion.velocityX, motion.velocityY) || 1
  motion.velocityX /= velocityLength
  motion.velocityY /= velocityLength
  motion.x += motion.velocityX * step
  motion.y += motion.velocityY * step
  reflectCaptureMotionAtBoundaries(motion)
}

export function moveCaptureTarget(
  motion: CaptureMotionState,
  settings: DigimonCaptureSettings,
  deltaSeconds: number
) {
  if (
    settings.movementPattern === 'stationary' ||
    settings.movementPattern === 'echoing'
  ) {
    return
  }
  if (motion.pauseRemaining > 0) {
    motion.pauseRemaining = Math.max(0, motion.pauseRemaining - deltaSeconds)
    return
  }

  const availableWidth = motion.maximumX - motion.minimumX
  const availableHeight = motion.maximumY - motion.minimumY
  const shortestAxis = Math.max(1, Math.min(availableWidth, availableHeight))
  const speed = (shortestAxis * motion.speed) / 100

  if (settings.movementPattern === 'unpredictable') {
    moveUnpredictably(motion, speed, deltaSeconds)
    return
  }

  motion.x += motion.velocityX * speed * deltaSeconds
  motion.y += motion.velocityY * speed * deltaSeconds
  reflectCaptureMotionAtBoundaries(motion)
}
