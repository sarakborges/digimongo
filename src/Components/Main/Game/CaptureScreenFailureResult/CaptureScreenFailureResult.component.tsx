import type { RefObject } from 'react'

import { Button } from '../../../../DesignSystem/Button'
import { AsyncOperationFeedback } from '../../../Global/AsyncOperationFeedback'

import { getTexts } from '../../../../Helpers/Language'

import './CaptureScreenFailureResult.style.css'

type CaptureScreenFailureResultProps = {
  resultRef: RefObject<HTMLDivElement | null>
  messageRef: RefObject<HTMLDivElement | null>
  actionRef: RefObject<HTMLDivElement | null>
  isSavingDismissal: boolean
  dismissSaveError: boolean
  onRetryDismissal: () => void
  onExit: () => void
}

export function CaptureScreenFailureResult({
  resultRef,
  messageRef,
  actionRef,
  isSavingDismissal,
  dismissSaveError,
  onRetryDismissal,
  onExit
}: CaptureScreenFailureResultProps) {
  return (
    <div
      ref={resultRef}
      className="capture-screen-result capture-screen-result-failed"
    >
      <div ref={messageRef} className="capture-screen-failure-message">
        <h2>{getTexts('GAME_CAPTURE_FAILURE_TITLE')}</h2>
        <p>{getTexts('GAME_CAPTURE_FAILURE_DESCRIPTION')}</p>
      </div>
      <div ref={actionRef}>
        <AsyncOperationFeedback
          isSaving={isSavingDismissal}
          savingMessage={getTexts('GAME_CAPTURE_DISMISS_SAVING')}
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
