import { useEffect, useRef } from 'react'

import type { DigimonCaptureSettings } from '../../../Types'
import type { CaptureStatus } from './captureMotion.type'
import { useCaptureMinigameInteraction } from './useCaptureMinigameInteraction.hook'
import { useCaptureTargetMovement } from './useCaptureTargetMovement.hook'

export function useCaptureMinigame(settings: DigimonCaptureSettings) {
  const arenaRef = useRef<HTMLDivElement | null>(null)
  const targetRef = useRef<HTMLDivElement | null>(null)
  const statusRef = useRef<CaptureStatus>('active')
  const requiredClicks = Math.max(1, Math.floor(settings.clicksRequired))
  const missEscapeChanceIncrease = Math.min(
    1,
    Math.max(0, settings.missEscapeChanceIncrease)
  )
  const interaction = useCaptureMinigameInteraction({
    settings,
    targetRef,
    statusRef,
    requiredClicks,
    missEscapeChanceIncrease
  })

  useCaptureTargetMovement({
    settings,
    arenaRef,
    targetRef,
    statusRef
  })

  useEffect(() => {
    if (!interaction.feedback) return
    const feedbackId = interaction.feedback.id
    const timeout = window.setTimeout(() => {
      interaction.setFeedback?.(null)
    }, 500)
    return () => window.clearTimeout(timeout)
  }, [interaction.feedback])

  return {
    arenaRef,
    targetRef,
    ...interaction
  }
}
