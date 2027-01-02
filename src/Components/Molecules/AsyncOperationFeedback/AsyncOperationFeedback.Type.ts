export type AsyncOperationFeedbackProps = {
  errorMessage: string | null
  retryLabel: string
  onRetry: () => void | Promise<void>
}
