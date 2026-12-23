import { type RefObject, useEffect } from 'react'

import type { DigimonCaptureSettings } from '../../../Types'
import type { CaptureStatus } from './captureMotion.type'
import { createCaptureMotionState } from './createCaptureMotionState.helper'
import { getMovementFrequency } from './getMovementFrequency.helper'
import { moveCaptureTarget } from './moveCaptureTarget.helper'
import { updateCaptureMovementBehavior } from './updateCaptureMovementBehavior.helper'
import { updateCaptureMovementBounds } from './updateCaptureMovementBounds.helper'

type UseCaptureTargetMovementProps = {
  settings: DigimonCaptureSettings
  arenaRef: RefObject<HTMLDivElement | null>
  targetRef: RefObject<HTMLDivElement | null>
  statusRef: RefObject<CaptureStatus>
}

export function useCaptureTargetMovement({
  settings,
  arenaRef,
  targetRef,
  statusRef
}: UseCaptureTargetMovementProps) {
  useEffect(() => {
    const arena = arenaRef.current
    if (!arena) return

    const motion = createCaptureMotionState(settings)
    let elapsed = 0
    let previousFrameTime = performance.now()
    let animationFrame = 0
    const movementFrequency = getMovementFrequency(settings.movementFrequency)

    const updateTargetPosition = () => {
      const target = targetRef.current
      if (!target) return
      target.style.left = `${motion.x}px`
      target.style.top = `${motion.y}px`
    }
    const updateBounds = () => {
      updateCaptureMovementBounds({
        motion,
        settings,
        arenaWidth: arena.clientWidth,
        arenaHeight: arena.clientHeight,
        movementFrequency
      })
      updateTargetPosition()
    }

    updateBounds()
    const resizeObserver =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(updateBounds)
    resizeObserver?.observe(arena)

    const animate = (timestamp: number) => {
      if (statusRef.current !== 'active') return
      const deltaSeconds = Math.max(0, (timestamp - previousFrameTime) / 1000)
      previousFrameTime = timestamp
      elapsed += deltaSeconds
      const boundary = moveCaptureTarget(
        motion,
        settings,
        Math.min(deltaSeconds, 0.05)
      )
      updateCaptureMovementBehavior(
        motion,
        settings,
        elapsed,
        movementFrequency,
        boundary
      )
      updateTargetPosition()
      animationFrame = requestAnimationFrame(animate)
    }

    animationFrame = requestAnimationFrame(animate)
    return () => {
      cancelAnimationFrame(animationFrame)
      resizeObserver?.disconnect()
    }
  }, [arenaRef, settings, statusRef, targetRef])
}
