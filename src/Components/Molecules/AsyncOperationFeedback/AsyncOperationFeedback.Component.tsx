import type { FC } from 'react'

import type { AsyncOperationFeedbackProps } from './AsyncOperationFeedback.Type'
import { FaRotate } from 'react-icons/fa6'

import { Button } from '@/DesignSystem/Button/Index'

import './AsyncOperationFeedback.Style.css'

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
        size="control-large"
        type="button"
        data-control="async-operation-retry"
        aria-label={retryLabel}
        title={retryLabel}
        onClick={onRetry}
      >
        <FaRotate data-slot="retry-icon" aria-hidden="true" />
      </Button>
    </div>
  )
}
