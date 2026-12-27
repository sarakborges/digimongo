import type { FC } from 'react'

import { Button } from '@/DesignSystem/Button'
import type { AsyncOperationFeedbackProps } from '@/Components/Global/AsyncOperationFeedback/AsyncOperationFeedback.type'
import { FaRotate } from 'react-icons/fa6'

import '@/Components/Global/AsyncOperationFeedback/AsyncOperationFeedback.style.css'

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
