import type { FC } from 'react'

import { Button } from '../../../DesignSystem/Button'
import { FaRotate } from 'react-icons/fa6'
import type { AsyncOperationFeedbackProps } from './AsyncOperationFeedback.type'

import './AsyncOperationFeedback.style.css'

export const AsyncOperationFeedback: FC<AsyncOperationFeedbackProps> = ({
  isSaving,
  errorMessage,
  retryLabel,
  onRetry
}) => {
  if (isSaving || !errorMessage) return null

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
