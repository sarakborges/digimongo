import { useEffect, useRef, useState } from 'react'

import { getTexts } from '@/Helpers/Language'
import {
  PLAYER_CLOUD_REQUEST_FINISHED_EVENT,
  PLAYER_CLOUD_REQUEST_STARTED_EVENT
} from '@/Helpers/Systems/PlayerCloud/requestPlayerCloud.helper'

import { LoadingSpinner } from '@/DesignSystem/LoadingSpinner'

import '@/Components/Main/Game/GameRequestOverlay/GameRequestOverlay.style.css'
import type {
  GameRequestEvent,
  GameRequestOverlayPhase,
  GameRequestOverlayProps
} from '@/Components/Main/Game/GameRequestOverlay/GameRequestOverlay.type'

export function GameRequestOverlay({
  enabled,
  forceVisible = false
}: GameRequestOverlayProps) {
  const requestsRef = useRef(new Set<string>())
  const [phase, setPhase] = useState<GameRequestOverlayPhase>(null)

  useEffect(() => {
    const handleStart = (event: Event) => {
      const { requestId } = (event as GameRequestEvent).detail
      if (!requestId || requestsRef.current.has(requestId)) return

      const wasIdle = requestsRef.current.size === 0
      requestsRef.current.add(requestId)
      if (wasIdle) setPhase('entering')
    }

    const handleFinish = (event: Event) => {
      const { requestId } = (event as GameRequestEvent).detail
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

  const visiblePhase = forceVisible ? 'active' : phase

  if (!enabled || visiblePhase === null) return null

  return (
    <div
      className="game-request-overlay"
      data-phase={visiblePhase}
      role="status"
      aria-live="polite"
      aria-label={getTexts('GAME_REQUEST_OVERLAY_LABEL')}
      onAnimationEnd={handleAnimationEnd}
    >
      <LoadingSpinner size="large" speed="normal" />
    </div>
  )
}
