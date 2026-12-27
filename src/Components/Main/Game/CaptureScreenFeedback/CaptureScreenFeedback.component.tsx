import '@/Components/Main/Game/CaptureScreenFeedback/CaptureScreenFeedback.style.css'
import type { CaptureScreenFeedbackProps } from '@/Components/Main/Game/CaptureScreenFeedback/CaptureScreenFeedback.type'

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
