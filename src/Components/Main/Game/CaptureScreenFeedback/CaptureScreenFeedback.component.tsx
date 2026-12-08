type CaptureScreenFeedbackProps = {
  id: number
  type: 'success' | 'error'
}

export function CaptureScreenFeedback({ id, type }: CaptureScreenFeedbackProps) {
  return (
    <div
      key={id}
      className={`capture-screen-feedback capture-screen-feedback-${type}`}
      aria-hidden="true"
    />
  )
}

import './CaptureScreenFeedback.style.css'
