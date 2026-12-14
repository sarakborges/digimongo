import { useEffect, useRef, useState } from 'react'

import { getTexts } from '../../../../Helpers/Language'
import {
  PLAYER_CLOUD_REQUEST_FINISHED_EVENT,
  PLAYER_CLOUD_REQUEST_STARTED_EVENT
} from '../../../../Helpers/Systems/PlayerCloud/requestPlayerCloud.helper'

import './GameRequestOverlay.style.css'

type RequestEvent = CustomEvent<{ requestId: string }>
type OverlayPhase = 'entering' | 'active' | 'exiting' | null

type GameRequestOverlayProps = {
  enabled: boolean
}

export function GameRequestOverlay({ enabled }: GameRequestOverlayProps) {
  const requestsRef = useRef(new Set<string>())
  const [phase, setPhase] = useState<OverlayPhase>(null)

  useEffect(() => {
    const handleStart = (event: Event) => {
      const { requestId } = (event as RequestEvent).detail
      if (!requestId || requestsRef.current.has(requestId)) return

      const wasIdle = requestsRef.current.size === 0
      requestsRef.current.add(requestId)
      if (wasIdle) setPhase('entering')
    }

    const handleFinish = (event: Event) => {
      const { requestId } = (event as RequestEvent).detail
      requestsRef.current.delete(requestId)

      if (requestsRef.current.size === 0) setPhase('exiting')
    }

    window.addEventListener(PLAYER_CLOUD_REQUEST_STARTED_EVENT, handleStart)
    window.addEventListener(PLAYER_CLOUD_REQUEST_FINISHED_EVENT, handleFinish)

    return () => {
      window.removeEventListener(
        PLAYER_CLOUD_REQUEST_STARTED_EVENT,
        handleStart
      )
      window.removeEventListener(
        PLAYER_CLOUD_REQUEST_FINISHED_EVENT,
        handleFinish
      )
    }
  }, [])

  function handleAnimationEnd() {
    if (phase === 'exiting' && requestsRef.current.size === 0) {
      setPhase(null)
    } else if (phase === 'entering') {
      setPhase('active')
    }
  }

  if (!enabled || phase === null) return null

  return (
    <div
      className={`game-request-overlay game-request-overlay-${phase}`}
      role="status"
      aria-live="polite"
      aria-label={getTexts('GAME_REQUEST_OVERLAY_LABEL')}
      onAnimationEnd={handleAnimationEnd}
    >
      <span className="game-request-overlay-spinner" aria-hidden="true" />
    </div>
  )
}
