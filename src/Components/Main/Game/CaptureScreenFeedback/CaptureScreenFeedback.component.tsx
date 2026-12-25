import type { CaptureScreenFeedbackProps } from './CaptureScreenFeedback.type'

import './CaptureScreenFeedback.style.css'

export function CaptureScreenFeedback({
  id,
  type
}: CaptureScreenFeedbackProps) {
  return (
    <div
      key={id}
      className="capture-screen-feedback"
      data-type={type}
      aria-hidden="true"
    />
  )
}
