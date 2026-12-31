import type { DigimonMovementPattern } from '../../../Types'

export type CaptureStatus = 'active' | 'success' | 'failed'
export type CaptureFeedback = { id: number; type: 'success' | 'error' }

export type CaptureMovementBoundary = {
  hitX: boolean
  hitY: boolean
}

export type CaptureMotionState = {
  x: number
  y: number
  velocityX: number
  velocityY: number
  targetVelocityX: number
  targetVelocityY: number
  speed: number
  nextBehaviorChange: number
  pauseRemaining: number
  minimumX: number
  maximumX: number
  minimumY: number
  maximumY: number
  currentPattern: DigimonMovementPattern | null
  waypointX: number
  waypointY: number
  initialized: boolean
}
