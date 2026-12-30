export type CaptureScreenFailureResultProps = {
  status: 'idle' | 'saving' | 'error'
  onRetryDismissal: () => void
  onExit: () => void
}
