import type { FC } from 'react'
import { FaRotate } from 'react-icons/fa6'

import { Button } from '../../../DesignSystem/Button'

import './AsyncOperationFeedback.style.css'

type AsyncOperationFeedbackProps = {
  isSaving: boolean
  savingMessage: string
  errorMessage: string | null
  retryLabel: string
  onRetry: () => void | Promise<void>
}

export const AsyncOperationFeedback: FC<AsyncOperationFeedbackProps> = ({
  isSaving,
  savingMessage,
  errorMessage,
  retryLabel,
  onRetry
}) => {
  if (!isSaving && !errorMessage) return null

  if (isSaving) {
    return (
      <div className="async-operation-feedback" role="status">
        <span
          className="async-operation-feedback-spinner"
          aria-hidden="true"
        />
        <span>{savingMessage}</span>
      </div>
    )
  }

  return (
    <div className="async-operation-feedback" role="alert">
      <p className="async-operation-feedback-error">{errorMessage}</p>
      <Button
        type="button"
        className="async-operation-feedback-retry"
        aria-label={retryLabel}
        title={retryLabel}
        onClick={onRetry}
      >
        <FaRotate aria-hidden="true" />
      </Button>
    </div>
  )
}
