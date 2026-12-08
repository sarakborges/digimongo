import { useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'

import { animateCaptureFailureResult } from './animateCaptureFailureResult.helper'
import { animateDigimonEscape } from './animateDigimonEscape.helper'

type UseCaptureFailureFlowProps = {
  encounterId: string
  status: 'active' | 'success' | 'failed'
  targetRef: RefObject<HTMLDivElement | null>
  onFlee: (encounterId: string) => void
}

export function useCaptureFailureFlow({
  encounterId,
  status,
  targetRef,
  onFlee
}: UseCaptureFailureFlowProps) {
  const [failureTransitionComplete, setFailureTransitionComplete] =
    useState(false)
  const resultRef = useRef<HTMLDivElement | null>(null)
  const messageRef = useRef<HTMLDivElement | null>(null)
  const actionRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (status !== 'failed') return

    const target = targetRef.current
    if (!target) {
      onFlee(encounterId)
      setFailureTransitionComplete(true)
      return
    }

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    let effectActive = true
    const animation = animateDigimonEscape(target, reducedMotion)

    animation.finished
      .then(() => {
        if (!effectActive) return
        onFlee(encounterId)
        setFailureTransitionComplete(true)
      })
      .catch(() => {})

    return () => {
      effectActive = false
      animation.cancel()
    }
  }, [encounterId, onFlee, status, targetRef])

  useEffect(() => {
    if (!failureTransitionComplete) return

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    const animations = animateCaptureFailureResult(
      {
        result: resultRef.current,
        message: messageRef.current,
        action: actionRef.current
      },
      reducedMotion
    )

    return () => animations.forEach((animation) => animation.cancel())
  }, [failureTransitionComplete])

  return {
    failureTransitionComplete,
    resultRef,
    messageRef,
    actionRef
  }
}
