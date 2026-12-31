import '@/Components/molecules/CaptureFeedback/CaptureFeedback.style.css'
import type { CaptureFeedbackProps } from '@/Components/molecules/CaptureFeedback/CaptureFeedback.type'

export function CaptureFeedback({
  id,
  type
}: CaptureFeedbackProps) {
  return (
    <div
      key={id}
      className="capture-screen-feedback"
      data-type={type}
      aria-hidden="true"
    />
  )
}
