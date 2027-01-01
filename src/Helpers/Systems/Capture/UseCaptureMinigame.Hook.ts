import { useRef } from 'react'

import type { CaptureStatus } from './CaptureMotion.Type'
import { useCaptureMinigameInteraction } from './UseCaptureMinigameInteraction.Hook'
import { useCaptureTargetMovement } from './UseCaptureTargetMovement.Hook'

import type { DigimonCaptureSettings } from '@/Types/Index'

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
    targetRef,
    statusRef,
    requiredClicks,
    missEscapeChanceIncrease,
    movementPatterns: settings.movementPatterns
  })

  useCaptureTargetMovement({
    settings,
    arenaRef,
    targetRef,
    statusRef
  })

  return {
    arenaRef,
    targetRef,
    ...interaction
  }
}
