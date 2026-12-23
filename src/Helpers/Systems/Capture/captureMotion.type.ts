export type CaptureStatus = 'active' | 'success' | 'failed'
export type CaptureFeedback = { id: number; type: 'success' | 'error' }

export type CaptureMotionState = {
  x: number
  y: number
  velocityX: number
  velocityY: number
  speed: number
  nextBehaviorChange: number
  pauseRemaining: number
  minimumX: number
  maximumX: number
  minimumY: number
  maximumY: number
  initialized: boolean
}

