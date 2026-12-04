import {
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent
} from 'react'

import type { DigimonCaptureSettings, DigimonMovementPattern } from '../../../Types'

import { getRandomBetween } from './getRandomBetween.helper'

type CaptureStatus = 'active' | 'success' | 'failed'

type PointerPosition = {
  pointerId: number
  clientX: number
  clientY: number
}

type MotionState = {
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
  waypointX: number
  waypointY: number
  initialized: boolean
}

const DIAGONAL_COMPONENT = Math.SQRT1_2

const MIXED_DIRECTIONS = [
  { x: -1, y: 0 },
  { x: 1, y: 0 },
  { x: 0, y: -1 },
  { x: 0, y: 1 },
  { x: -DIAGONAL_COMPONENT, y: -DIAGONAL_COMPONENT },
  { x: DIAGONAL_COMPONENT, y: -DIAGONAL_COMPONENT },
  { x: -DIAGONAL_COMPONENT, y: DIAGONAL_COMPONENT },
  { x: DIAGONAL_COMPONENT, y: DIAGONAL_COMPONENT }
]

function getMovementFrequency(pattern: DigimonMovementPattern, frequency?: number) {
  const defaults: Record<DigimonMovementPattern, number> = {
    stationary: 1.5,
    horizontal: 1.5,
    vertical: 1.5,
    diagonal: 1.5,
    mixed: 1.25,
    chaotic: 0.55,
    unpredictable: 1.8
  }

  return Math.max(0.2, frequency ?? defaults[pattern])
}

export function useCaptureMinigame(settings: DigimonCaptureSettings) {
  const arenaRef = useRef<HTMLDivElement | null>(null)
  const targetRef = useRef<HTMLButtonElement | null>(null)
  const pointerRef = useRef<PointerPosition | null>(null)
  const statusRef = useRef<CaptureStatus>('active')
  const progressRef = useRef(0)
  const motionRef = useRef<MotionState>({
    x: 0,
    y: 0,
    velocityX: -1,
    velocityY: 0,
    speed: settings.movementSpeed,
    nextBehaviorChange: 0,
    pauseRemaining: 0,
    minimumX: 0,
    maximumX: 0,
    minimumY: 0,
    maximumY: 0,
    waypointX: 0,
    waypointY: 0,
    initialized: false
  })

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

    const movementFrequency = getMovementFrequency(
      settings.movementPattern,
      settings.movementFrequency
    )

    function updateTargetPosition() {
      const target = targetRef.current

      if (!target) {
        return
      }

      target.style.left = `${motion.x}px`
      target.style.top = `${motion.y}px`
    }

    function setRandomWaypoint() {
      motion.waypointX = getRandomBetween(motion.minimumX, motion.maximumX)
      motion.waypointY = getRandomBetween(motion.minimumY, motion.maximumY)
    }

    function setRandomDirection() {
      const angle = Math.random() * Math.PI * 2

      motion.velocityX = Math.cos(angle)
      motion.velocityY = Math.sin(angle)
    }

    function setInitialDirection() {
      switch (settings.movementPattern) {
        case 'horizontal':
          motion.velocityX = -1
          motion.velocityY = 0
          break
        case 'vertical':
          motion.velocityX = 0
          motion.velocityY = -1
          break
        case 'diagonal':
          motion.velocityX = -DIAGONAL_COMPONENT
          motion.velocityY = -DIAGONAL_COMPONENT
          break
        case 'mixed': {
          const direction =
            MIXED_DIRECTIONS[Math.floor(Math.random() * MIXED_DIRECTIONS.length)]

          motion.velocityX = direction.x
          motion.velocityY = direction.y
          break
        }
        case 'chaotic':
          setRandomDirection()
          break
        case 'unpredictable':
        case 'stationary':
          motion.velocityX = 0
          motion.velocityY = 0
          break
      }
    }

    function updateMovementBounds() {
      const halfWidth = settings.hitboxWidth / 2
      const halfHeight = settings.hitboxHeight / 2
      const arenaWidth = arena.clientWidth
      const arenaHeight = arena.clientHeight

      motion.minimumX =
        arenaWidth >= settings.hitboxWidth ? halfWidth : arenaWidth / 2
      motion.maximumX =
        arenaWidth >= settings.hitboxWidth
          ? arenaWidth - halfWidth
          : arenaWidth / 2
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
          case 'mixed':
          case 'chaotic':
          case 'unpredictable':
            motion.x = centerX
            motion.y = centerY
            break
        }

        setInitialDirection()
        setRandomWaypoint()
        motion.nextBehaviorChange = movementFrequency
        motion.initialized = true
      } else {
        motion.x = Math.min(
          motion.maximumX,
          Math.max(motion.minimumX, motion.x)
        )
        motion.y = Math.min(
          motion.maximumY,
          Math.max(motion.minimumY, motion.y)
        )
        motion.waypointX = Math.min(
          motion.maximumX,
          Math.max(motion.minimumX, motion.waypointX)
        )
        motion.waypointY = Math.min(
          motion.maximumY,
          Math.max(motion.minimumY, motion.waypointY)
        )
      }

      updateTargetPosition()
    }

    function updateMovementBehavior(currentElapsed: number) {
      if (
        currentElapsed < motion.nextBehaviorChange ||
        !['mixed', 'chaotic', 'unpredictable'].includes(settings.movementPattern)
      ) {
        return
      }

      if (settings.movementPattern === 'mixed') {
        const direction =
          MIXED_DIRECTIONS[Math.floor(Math.random() * MIXED_DIRECTIONS.length)]

        motion.velocityX = direction.x
        motion.velocityY = direction.y
      } else if (settings.movementPattern === 'chaotic') {
        setRandomDirection()
      } else {
        setRandomWaypoint()
      }

      const speedRange = settings.movementSpeedRange

      motion.speed = speedRange
        ? getRandomBetween(
            Math.min(speedRange.min, speedRange.max),
            Math.max(speedRange.min, speedRange.max)
          )
        : settings.movementSpeed

      const pauseRange = settings.movementPauseDuration

      if (pauseRange && Math.random() < 0.22) {
        motion.pauseRemaining = getRandomBetween(
          Math.min(pauseRange.min, pauseRange.max),
          Math.max(pauseRange.min, pauseRange.max)
        )
      }

      motion.nextBehaviorChange = currentElapsed + movementFrequency
    }

    function reflectAtBoundaries() {
      if (motion.x <= motion.minimumX) {
        motion.x = motion.minimumX
        motion.velocityX = Math.abs(motion.velocityX)
      } else if (motion.x >= motion.maximumX) {
        motion.x = motion.maximumX
        motion.velocityX = -Math.abs(motion.velocityX)
      }

      if (motion.y <= motion.minimumY) {
        motion.y = motion.minimumY
        motion.velocityY = Math.abs(motion.velocityY)
      } else if (motion.y >= motion.maximumY) {
        motion.y = motion.maximumY
        motion.velocityY = -Math.abs(motion.velocityY)
      }
    }

    function moveUnpredictably(speed: number, deltaSeconds: number) {
      const deltaX = motion.waypointX - motion.x
      const deltaY = motion.waypointY - motion.y
      const distance = Math.hypot(deltaX, deltaY)
      const step = speed * deltaSeconds

      if (distance <= step || distance === 0) {
        motion.x = motion.waypointX
        motion.y = motion.waypointY
        setRandomWaypoint()
        return
      }

      const directionX = deltaX / distance
      const directionY = deltaY / distance
      const steering = Math.min(1, deltaSeconds * 3)

      motion.velocityX += (directionX - motion.velocityX) * steering
      motion.velocityY += (directionY - motion.velocityY) * steering

      const velocityLength = Math.hypot(
        motion.velocityX,
        motion.velocityY
      ) || 1

      motion.velocityX /= velocityLength
      motion.velocityY /= velocityLength

      motion.x += motion.velocityX * step
      motion.y += motion.velocityY * step
      reflectAtBoundaries()
    }

    function updateDigimonPosition(deltaSeconds: number) {
      if (settings.movementPattern === 'stationary') {
        return
      }

      if (motion.pauseRemaining > 0) {
        motion.pauseRemaining = Math.max(
          0,
          motion.pauseRemaining - deltaSeconds
        )
        return
      }

      const shortestTravelAxis = Math.min(
        motion.maximumX - motion.minimumX || Infinity,
        motion.maximumY - motion.minimumY || Infinity
      )
      const speed = (shortestTravelAxis * motion.speed) / 100

      if (settings.movementPattern === 'unpredictable') {
        moveUnpredictably(speed, deltaSeconds)
      } else {
        motion.x += motion.velocityX * speed * deltaSeconds
        motion.y += motion.velocityY * speed * deltaSeconds
        reflectAtBoundaries()
      }

      updateTargetPosition()
    }

    updateMovementBounds()

    const resizeObserver =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(updateMovementBounds)

    resizeObserver?.observe(arena)

    function animate(timestamp: number) {
      if (statusRef.current !== 'active') {
        return
      }

      const deltaSeconds = Math.max(0, (timestamp - previousFrameTime) / 1000)
      const movementDelta = Math.min(deltaSeconds, 0.05)
      const previousElapsed = elapsed

      previousFrameTime = timestamp
      elapsed += deltaSeconds

      updateMovementBehavior(elapsed)
      updateDigimonPosition(movementDelta)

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
    progress,
    timeRemaining,
    status,
    handlePointerDown,
    handlePointerMove,
    handlePointerEnd
  }
}
