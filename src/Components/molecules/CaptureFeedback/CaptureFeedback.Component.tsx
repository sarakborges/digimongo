import '@/Components/molecules/CaptureFeedback/CaptureFeedback.Style.css'
import type { CaptureFeedbackProps } from '@/Components/molecules/CaptureFeedback/CaptureFeedback.Type'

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
