export type LoadingScreenProps = {
  error: string | null
  isReady: boolean
  onRetry: () => void
  onFinished: () => void
}
