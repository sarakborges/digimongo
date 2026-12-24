export type AsyncOperationFeedbackProps = {
  isSaving: boolean
  savingMessage?: string
  errorMessage: string | null
  retryLabel: string
  onRetry: () => void | Promise<void>
}
