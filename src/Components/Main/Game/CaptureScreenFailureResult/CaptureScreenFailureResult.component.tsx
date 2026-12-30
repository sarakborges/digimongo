import { useEffect, useRef } from 'react'

import { animateCaptureFailureResult } from '@/Helpers/Systems/Capture/animateCaptureFailureResult.helper'
import { getTexts } from '@/Helpers/Language'

import { Button } from '@/DesignSystem/Button'

import { AsyncOperationFeedback } from '@/Components/Global/AsyncOperationFeedback'
import '@/Components/Main/Game/CaptureScreenFailureResult/CaptureScreenFailureResult.style.css'
import type { CaptureScreenFailureResultProps } from '@/Components/Main/Game/CaptureScreenFailureResult/CaptureScreenFailureResult.type'

export function CaptureScreenFailureResult({
  status,
  onRetryDismissal,
  onExit
}: CaptureScreenFailureResultProps) {
  const resultRef = useRef<HTMLDivElement | null>(null)
  const messageRef = useRef<HTMLDivElement | null>(null)
  const actionRef = useRef<HTMLDivElement | null>(null)
  const isSavingDismissal = status === 'saving'
  const dismissSaveError = status === 'error'

  useEffect(() => {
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
  }, [])

  return (
    <div ref={resultRef} className="capture-screen-result" data-state="failed">
      <div ref={messageRef} className="capture-screen-failure-message">
        <h2 data-slot="title">{getTexts('GAME_CAPTURE_FAILURE_TITLE')}</h2>
        <p data-slot="description">
          {getTexts('GAME_CAPTURE_FAILURE_DESCRIPTION')}
        </p>
      </div>
      <div ref={actionRef}>
        <AsyncOperationFeedback
          isSaving={isSavingDismissal}
          errorMessage={
            dismissSaveError
              ? getTexts('GAME_CAPTURE_DISMISS_SAVE_ERROR')
              : null
          }
          retryLabel={getTexts('GAME_CAPTURE_DISMISS_RETRY')}
          onRetry={onRetryDismissal}
        />
        {!isSavingDismissal && (
          <Button type="button" onClick={onExit}>
            {getTexts('UI_RETURN_TO_MAP')}
          </Button>
        )}
      </div>
    </div>
  )
}
