import { useCallback, useEffect, useRef, useState } from 'react'
import type { RefObject } from 'react'

import { useAsyncOperation } from '../AsyncOperation'
import { animateCaptureFailureResult } from './animateCaptureFailureResult.helper'
import { animateDigimonEscape } from './animateDigimonEscape.helper'

type UseCaptureFailureFlowProps = {
  encounterId: string
  status: 'active' | 'success' | 'failed'
  targetRef: RefObject<HTMLDivElement | null>
  onFlee: (encounterId: string) => Promise<boolean>
}

export function useCaptureFailureFlow({
  encounterId,
  status,
  targetRef,
  onFlee
}: UseCaptureFailureFlowProps) {
  const [failureTransitionComplete, setFailureTransitionComplete] =
    useState(false)
  const dismissalOperation = useAsyncOperation()
  const persistFlee = useCallback(
    () => dismissalOperation.run(() => onFlee(encounterId)),
    [dismissalOperation.run, encounterId, onFlee]
  )
  const retryFlee = useCallback(async () => {
    await dismissalOperation.retry()
  }, [dismissalOperation.retry])
  const resultRef = useRef<HTMLDivElement | null>(null)
  const messageRef = useRef<HTMLDivElement | null>(null)
  const actionRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (status !== 'failed') return

    const target = targetRef.current
    if (!target) {
      setFailureTransitionComplete(true)
      void persistFlee()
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
        setFailureTransitionComplete(true)
        void persistFlee()
      })
      .catch(() => {})

    return () => {
      effectActive = false
      animation.cancel()
    }
  }, [persistFlee, status, targetRef])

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
    isSavingDismissal: dismissalOperation.isRunning,
    dismissSaveError: dismissalOperation.hasError,
    retryFlee,
    resultRef,
    messageRef,
    actionRef
  }
}
