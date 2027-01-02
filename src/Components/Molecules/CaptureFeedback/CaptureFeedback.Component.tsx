import type { CaptureFeedbackProps } from './CaptureFeedback.Type'

import './CaptureFeedback.Style.css'

export function CaptureFeedback({ id, type }: CaptureFeedbackProps) {
  return (
    <div
      key={id}
      className="capture-screen-feedback"
      data-type={type}
      aria-hidden="true"
    />
  )
}
