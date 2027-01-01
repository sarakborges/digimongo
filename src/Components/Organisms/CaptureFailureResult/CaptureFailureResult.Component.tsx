import { useEffect, useRef } from 'react'

import type { CaptureFailureResultProps } from './CaptureFailureResult.Type'

import { getTexts } from '@/Helpers/Language/Index'
import { animateCaptureFailureResult } from '@/Helpers/Systems/Capture/AnimateCaptureFailureResult.Helper'

import { Button } from '@/DesignSystem/Button/Index'

import { AsyncOperationFeedback } from '@/Components/Molecules/AsyncOperationFeedback/Index'

import './CaptureFailureResult.Style.css'

export function CaptureFailureResult({
  status,
  onRetryDismissal,
  onExit
}: CaptureFailureResultProps) {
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
