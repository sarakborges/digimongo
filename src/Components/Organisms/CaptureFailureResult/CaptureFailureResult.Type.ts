export type CaptureFailureResultProps = {
  status: 'idle' | 'saving' | 'error'
  onRetryDismissal: () => void
  onExit: () => void
}
