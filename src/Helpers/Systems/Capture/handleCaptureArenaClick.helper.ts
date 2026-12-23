import type { MutableRefObject, PointerEvent, RefObject } from 'react'

import type { DigimonMovementPattern } from '../../../Types'

import {
  CLICK_INTERVAL_MS,
  ECHOING_MINIMUM_OPACITY
} from './captureMotion.constants'
import type { CaptureFeedback, CaptureStatus } from './captureMotion.type'

type HandleCaptureArenaClickProps = {
  event: PointerEvent<HTMLDivElement>
  targetRef: RefObject<HTMLDivElement | null>
  statusRef: MutableRefObject<CaptureStatus>
  successfulClicksRef: MutableRefObject<number>
  missedClicksRef: MutableRefObject<number>
  lastClickAtRef: MutableRefObject<number | null>
  requiredClicks: number
  missEscapeChanceIncrease: number
  movementPatterns: DigimonMovementPattern[]
  onProgressChange: (progress: number) => void
  onFeedback: (type: CaptureFeedback['type']) => void
  onError: () => void
  onStatusChange: (status: CaptureStatus) => void
}

export function handleCaptureArenaClick({
  event,
  targetRef,
  statusRef,
  successfulClicksRef,
  missedClicksRef,
  lastClickAtRef,
  requiredClicks,
  missEscapeChanceIncrease,
  movementPatterns,
  onProgressChange,
  onFeedback,
  onError,
  onStatusChange
}: HandleCaptureArenaClickProps) {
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

  const target = targetRef.current
  const bounds = target?.getBoundingClientRect()
  const isVisible =
    !movementPatterns.includes('echoing') ||
    (target !== null &&
      Number.parseFloat(window.getComputedStyle(target).opacity) >=
        ECHOING_MINIMUM_OPACITY)
  const hit =
    isVisible &&
    bounds &&
    event.clientX >= bounds.left &&
    event.clientX <= bounds.right &&
    event.clientY >= bounds.top &&
    event.clientY <= bounds.bottom

  if (hit) {
    const clicks = successfulClicksRef.current + 1
    successfulClicksRef.current = clicks
    onProgressChange(Math.min(100, (clicks / requiredClicks) * 100))
    onFeedback('success')

    if (clicks >= requiredClicks) {
      statusRef.current = 'success'
      onStatusChange('success')
    }
    return
  }

  const misses = missedClicksRef.current + 1
  const escapeChance = Math.min(1, misses * missEscapeChanceIncrease)
  missedClicksRef.current = misses
  onError()
  onFeedback('error')

  if (escapeChance >= 1 || Math.random() < escapeChance) {
    statusRef.current = 'failed'
    onStatusChange('failed')
  }
}
