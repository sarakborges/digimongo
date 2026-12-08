import {
  type MutableRefObject,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
  useEffect,
  useRef,
  useState
} from 'react'

import { CLICK_INTERVAL_MS } from './captureMotion.constants'
import type { CaptureFeedback, CaptureStatus } from './captureMotion.type'

type UseCaptureMinigameInteractionProps = {
  targetRef: RefObject<HTMLDivElement | null>
  statusRef: MutableRefObject<CaptureStatus>
  requiredClicks: number
  missEscapeChanceIncrease: number
}

export function useCaptureMinigameInteraction({
  targetRef,
  statusRef,
  requiredClicks,
  missEscapeChanceIncrease
}: UseCaptureMinigameInteractionProps) {
  const successfulClicksRef = useRef(0)
  const missedClicksRef = useRef(0)
  const lastClickAtRef = useRef<number | null>(null)
  const feedbackIdRef = useRef(0)
  const [progress, setProgress] = useState(0)
  const [feedback, setFeedback] = useState<CaptureFeedback | null>(null)
  const [hasErrors, setHasErrors] = useState(false)
  const [status, setStatus] = useState<CaptureStatus>('active')

  useEffect(() => {
    if (!feedback) return
    const feedbackId = feedback.id
    const timeout = window.setTimeout(() => {
      setFeedback((current) => (current?.id === feedbackId ? null : current))
    }, 500)
    return () => window.clearTimeout(timeout)
  }, [feedback])

  const triggerFeedback = (type: CaptureFeedback['type']) => {
    feedbackIdRef.current += 1
    setFeedback({ id: feedbackIdRef.current, type })
  }

  const handleArenaPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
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
      const nextClicks = successfulClicksRef.current + 1
      successfulClicksRef.current = nextClicks
      setProgress(Math.min(100, (nextClicks / requiredClicks) * 100))
      triggerFeedback('success')

      if (nextClicks >= requiredClicks) {
        statusRef.current = 'success'
        setStatus('success')
      }
      return
    }

    const nextMisses = missedClicksRef.current + 1
    const escapeChance = Math.min(1, nextMisses * missEscapeChanceIncrease)
    missedClicksRef.current = nextMisses
    setHasErrors(true)
    triggerFeedback('error')

    if (escapeChance >= 1 || Math.random() < escapeChance) {
      statusRef.current = 'failed'
      setStatus('failed')
    }
  }

  return {
    progress,
    feedback,
    hasErrors,
    noErrors: !hasErrors,
    status,
    handleArenaPointerDown
  }
}
