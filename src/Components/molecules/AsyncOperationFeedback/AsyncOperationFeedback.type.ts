export type AsyncOperationFeedbackProps = {
  isSaving: boolean
  errorMessage: string | null
  retryLabel: string
  onRetry: () => void | Promise<void>
}
