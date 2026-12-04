import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent
} from 'react'

import type { DigimonCaptureSettings } from '../../../Types'

type CaptureStatus = 'active' | 'success' | 'failed'

type PointerPosition = {
  pointerId: number
  clientX: number
  clientY: number
}

type MotionState = {
  position: number
  direction: -1 | 1
  speed: number
  nextBehaviorChange: number
  pauseRemaining: number
  minimumPosition: number
  maximumPosition: number
  initialized: boolean
}

function getRandomBetween(minimum: number, maximum: number) {
  return minimum + Math.random() * (maximum - minimum)
}

export function useCaptureMinigame(settings: DigimonCaptureSettings) {
  const arenaRef = useRef<HTMLDivElement | null>(null)
  const targetRef = useRef<HTMLButtonElement | null>(null)
  const pointerRef = useRef<PointerPosition | null>(null)
  const statusRef = useRef<CaptureStatus>('active')
  const progressRef = useRef(0)
  const motionRef = useRef<MotionState>({
    position: 0,
    direction: -1,
    speed: settings.movementSpeed,
    nextBehaviorChange: settings.movementFrequency ?? 1.5,
    pauseRemaining: 0,
    minimumPosition: 0,
    maximumPosition: 0,
    initialized: false
  })

  const [position, setPosition] = useState(0)
  const [progress, setProgress] = useState(0)
  const [timeRemaining, setTimeRemaining] = useState(settings.timeLimit)
  const [status, setStatus] = useState<CaptureStatus>('active')

  useEffect(() => {
    const arena = arenaRef.current

    if (!arena) {
      return
    }

    const motion = motionRef.current
    let elapsed = 0
    let previousFrameTime = performance.now()
    let lastProgressUpdate = 0
    let lastTimerUpdate = 0
    let animationFrame = 0

    function updateMovementBounds() {
      const halfHitbox = settings.hitboxWidth / 2
      const arenaWidth = arena.clientWidth
      const travelWidth = Math.max(0, arenaWidth - settings.hitboxWidth)

      motion.minimumPosition = halfHitbox
      motion.maximumPosition = halfHitbox + travelWidth

      if (!motion.initialized) {
        motion.position =
          settings.movementPattern === 'stationary'
            ? arenaWidth / 2
            : motion.maximumPosition
        motion.initialized = true
      } else {
        motion.position = Math.min(
          motion.maximumPosition,
          Math.max(motion.minimumPosition, motion.position)
        )
      }

      setPosition(motion.position)
    }

    updateMovementBounds()

    const resizeObserver =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(updateMovementBounds)

    resizeObserver?.observe(arena)

    function updateIrregularMovement(currentElapsed: number) {
      const frequency = Math.max(0.25, settings.movementFrequency ?? 1.5)

      if (currentElapsed < motion.nextBehaviorChange) {
        return
      }

      const pauseRange = settings.movementPauseDuration
      const speedRange = settings.movementSpeedRange

      if (pauseRange && Math.random() < 0.28) {
        motion.pauseRemaining = getRandomBetween(pauseRange.min, pauseRange.max)
      } else {
        if (speedRange) {
          motion.speed = getRandomBetween(speedRange.min, speedRange.max)
        }

        if (Math.random() < 0.24) {
          motion.direction = motion.direction === -1 ? 1 : -1
        }
      }

      motion.nextBehaviorChange = currentElapsed + frequency
    }

    function animate(timestamp: number) {
      if (statusRef.current !== 'active') {
        return
      }

      const deltaSeconds = Math.max(0, (timestamp - previousFrameTime) / 1000)
      const movementDelta = Math.min(deltaSeconds, 0.05)
      const previousElapsed = elapsed

      previousFrameTime = timestamp
      elapsed += deltaSeconds

      if (settings.movementPattern === 'irregular') {
        updateIrregularMovement(elapsed)
      }

      if (settings.movementPattern !== 'stationary') {
        if (motion.pauseRemaining > 0) {
          motion.pauseRemaining = Math.max(0, motion.pauseRemaining - movementDelta)
        } else {
          const travelWidth =
            motion.maximumPosition - motion.minimumPosition
          const speed = (travelWidth * motion.speed) / 100

          motion.position += motion.direction * speed * movementDelta

          if (motion.position <= motion.minimumPosition) {
            motion.position = motion.minimumPosition
            motion.direction = 1
          } else if (motion.position >= motion.maximumPosition) {
            motion.position = motion.maximumPosition
            motion.direction = -1
          }
        }

        setPosition(motion.position)
      }

      const bounds = targetRef.current?.getBoundingClientRect()
      const pointer = pointerRef.current
      const isPointerInsideTarget =
        pointer !== null &&
        bounds !== undefined &&
        pointer.clientX >= bounds.left &&
        pointer.clientX <= bounds.right &&
        pointer.clientY >= bounds.top &&
        pointer.clientY <= bounds.bottom

      const availableProgressTime = Math.min(
        deltaSeconds,
        Math.max(0, settings.timeLimit - previousElapsed)
      )

      if (isPointerInsideTarget) {
        progressRef.current += settings.captureRate * availableProgressTime
      }

      const nextTimeRemaining = Math.max(0, settings.timeLimit - elapsed)

      if (progressRef.current >= 100) {
        progressRef.current = 100
        statusRef.current = 'success'
        setProgress(100)
        setTimeRemaining(nextTimeRemaining)
        setStatus('success')
        return
      }

      if (elapsed >= settings.timeLimit) {
        statusRef.current = 'failed'
        setProgress(progressRef.current)
        setTimeRemaining(0)
        setStatus('failed')
        return
      }

      if (timestamp - lastProgressUpdate >= 50) {
        setProgress(progressRef.current)
        lastProgressUpdate = timestamp
      }

      if (timestamp - lastTimerUpdate >= 100) {
        setTimeRemaining(nextTimeRemaining)
        lastTimerUpdate = timestamp
      }

      animationFrame = requestAnimationFrame(animate)
    }

    animationFrame = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animationFrame)
      resizeObserver?.disconnect()
    }
  }, [settings])

  function handlePointerDown(event: ReactPointerEvent<HTMLButtonElement>) {
    if (statusRef.current !== 'active' || pointerRef.current) {
      return
    }

    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)

    pointerRef.current = {
      pointerId: event.pointerId,
      clientX: event.clientX,
      clientY: event.clientY
    }
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLButtonElement>) {
    if (pointerRef.current?.pointerId !== event.pointerId) {
      return
    }

    pointerRef.current = {
      pointerId: event.pointerId,
      clientX: event.clientX,
      clientY: event.clientY
    }
  }

  function handlePointerEnd(event: ReactPointerEvent<HTMLButtonElement>) {
    if (pointerRef.current?.pointerId === event.pointerId) {
      pointerRef.current = null
    }
  }

  return {
    arenaRef,
    targetRef,
    position,
    progress,
    timeRemaining,
    status,
    handlePointerDown,
    handlePointerMove,
    handlePointerEnd
  }
}
