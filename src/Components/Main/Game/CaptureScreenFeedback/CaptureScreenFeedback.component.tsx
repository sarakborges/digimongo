import type { CaptureScreenFeedbackProps } from '@/Components/Main/Game/CaptureScreenFeedback/CaptureScreenFeedback.type'

import '@/Components/Main/Game/CaptureScreenFeedback/CaptureScreenFeedback.style.css'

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
