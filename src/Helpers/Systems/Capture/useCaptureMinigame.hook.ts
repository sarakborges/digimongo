import {
  type PointerEvent as ReactPointerEvent,
  useEffect,
  useRef,
  useState
} from 'react'

import type { DigimonCaptureSettings } from '../../../Types'
import { getMovementFrequency } from './getMovementFrequency.helper'
import { getRandomBetween } from './getRandomBetween.helper'

type CaptureStatus = 'active' | 'success' | 'failed'
type CaptureFeedback = { id: number; type: 'success' | 'error' }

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

const CLICK_INTERVAL_MS = 400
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

export function useCaptureMinigame(settings: DigimonCaptureSettings) {
  const arenaRef = useRef<HTMLDivElement | null>(null)
  const targetRef = useRef<HTMLDivElement | null>(null)
  const statusRef = useRef<CaptureStatus>('active')
  const successfulClicksRef = useRef(0)
  const requiredClicks = Math.max(1, Math.floor(settings.clicksRequired))
  const missEscapeChanceIncrease = Math.min(
    1,
    Math.max(0, settings.missEscapeChanceIncrease)
  )
  const missedClicksRef = useRef(0)
  const lastClickAtRef = useRef<number | null>(null)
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

  const feedbackIdRef = useRef(0)
  const [progress, setProgress] = useState(0)
  const [feedback, setFeedback] = useState<CaptureFeedback | null>(null)
  const [hasErrors, setHasErrors] = useState(false)
  const [status, setStatus] = useState<CaptureStatus>('active')

  useEffect(() => {
    if (!feedback) {
      return
    }

    const feedbackId = feedback.id
    const timeout = window.setTimeout(() => {
      setFeedback((currentFeedback) =>
        currentFeedback?.id === feedbackId ? null : currentFeedback
      )
    }, 500)

    return () => window.clearTimeout(timeout)
  }, [feedback])

  useEffect(() => {
    const arena = arenaRef.current

    if (!arena) {
      return
    }

    const motion = motionRef.current
    let elapsed = 0
    let previousFrameTime = performance.now()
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
            MIXED_DIRECTIONS[
              Math.floor(Math.random() * MIXED_DIRECTIONS.length)
            ]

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
      const arenaWidth = arenaRef.current?.clientWidth ?? 0
      const arenaHeight = arenaRef.current?.clientHeight ?? 0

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
      const hasDynamicTrajectory =
        settings.movementPattern === 'mixed' ||
        settings.movementPattern === 'chaotic' ||
        settings.movementPattern === 'unpredictable'

      if (currentElapsed < motion.nextBehaviorChange || !hasDynamicTrajectory) {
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

      const velocityLength = Math.hypot(motion.velocityX, motion.velocityY) || 1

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

      const availableTravelWidth = motion.maximumX - motion.minimumX
      const availableTravelHeight = motion.maximumY - motion.minimumY
      const shortestTravelAxis = Math.max(
        1,
        Math.min(availableTravelWidth, availableTravelHeight)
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

      previousFrameTime = timestamp
      elapsed += deltaSeconds

      updateMovementBehavior(elapsed)
      updateDigimonPosition(movementDelta)

      animationFrame = requestAnimationFrame(animate)
    }

    animationFrame = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animationFrame)
      resizeObserver?.disconnect()
    }
  }, [settings])

  function triggerFeedback(type: CaptureFeedback['type']) {
    feedbackIdRef.current += 1
    setFeedback({ id: feedbackIdRef.current, type })
  }

  function handleArenaPointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (
      statusRef.current !== 'active' ||
      !event.isPrimary ||
      event.button !== 0
    ) {
      return
    }

    event.preventDefault()

    const now = performance.now()

    if (
      lastClickAtRef.current !== null &&
      now - lastClickAtRef.current < CLICK_INTERVAL_MS
    ) {
      return
    }

    lastClickAtRef.current = now

    const targetBounds = targetRef.current?.getBoundingClientRect()

    if (
      targetBounds &&
      event.clientX >= targetBounds.left &&
      event.clientX <= targetBounds.right &&
      event.clientY >= targetBounds.top &&
      event.clientY <= targetBounds.bottom
    ) {
      const nextSuccessfulClicks = successfulClicksRef.current + 1
      const nextProgress = Math.min(
        100,
        (nextSuccessfulClicks / requiredClicks) * 100
      )

      successfulClicksRef.current = nextSuccessfulClicks
      setProgress(nextProgress)
      triggerFeedback('success')

      if (nextSuccessfulClicks >= requiredClicks) {
        statusRef.current = 'success'
        setStatus('success')
      }

      return
    }

    const nextMissedClicks = missedClicksRef.current + 1
    const currentEscapeChance = Math.min(
      1,
      nextMissedClicks * missEscapeChanceIncrease
    )
    missedClicksRef.current = nextMissedClicks
    setHasErrors(true)
    triggerFeedback('error')

    if (currentEscapeChance >= 1 || Math.random() < currentEscapeChance) {
      statusRef.current = 'failed'
      setStatus('failed')
    }
  }

  return {
    arenaRef,
    targetRef,
    progress,
    feedback,
    hasErrors,
    noErrors: !hasErrors,
    status,
    handleArenaPointerDown
  }
}
