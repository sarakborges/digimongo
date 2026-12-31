import type { DigimonCaptureSettings } from '../../../Types'
import type { CaptureMotionState } from './CaptureMotion.type'

export function createCaptureMotionState(
  settings: DigimonCaptureSettings
): CaptureMotionState {
  return {
    x: 0,
    y: 0,
    velocityX: 0,
    velocityY: 0,
    targetVelocityX: 0,
    targetVelocityY: 0,
    speed: settings.movementSpeed,
    nextBehaviorChange: 0,
    pauseRemaining: 0,
    minimumX: 0,
    maximumX: 0,
    minimumY: 0,
    maximumY: 0,
    currentPattern: null,
    waypointX: 0,
    waypointY: 0,
    initialized: false
  }
}
