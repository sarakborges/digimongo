import type { CaptureMotionState } from './captureMotion.type'

export function setCaptureMotionWaypoint(motion: CaptureMotionState) {
  motion.waypointX =
    motion.minimumX + Math.random() * (motion.maximumX - motion.minimumX)
  motion.waypointY =
    motion.minimumY + Math.random() * (motion.maximumY - motion.minimumY)
}
