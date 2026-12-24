import {
  type MutableRefObject,
  type PointerEvent as ReactPointerEvent,
  type RefObject,
  useEffect,
  useRef,
  useState
} from 'react'

import type { DigimonMovementPattern } from '../../../Types'
import type { CaptureFeedback, CaptureStatus } from './captureMotion.type'
import { handleCaptureArenaClick } from './handleCaptureArenaClick.helper'

type UseCaptureMinigameInteractionProps = {
  targetRef: RefObject<HTMLDivElement | null>
  statusRef: MutableRefObject<CaptureStatus>
  requiredClicks: number
  missEscapeChanceIncrease: number
  movementPatterns: DigimonMovementPattern[]
}

export function useCaptureMinigameInteraction({
  targetRef,
  statusRef,
  requiredClicks,
  missEscapeChanceIncrease,
  movementPatterns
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
    handleCaptureArenaClick({
      event,
      targetRef,
      statusRef,
      successfulClicksRef,
      missedClicksRef,
      lastClickAtRef,
      requiredClicks,
      missEscapeChanceIncrease,
      movementPatterns,
      onProgressChange: setProgress,
      onFeedback: triggerFeedback,
      onError: () => setHasErrors(true),
      onStatusChange: setStatus
    })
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
