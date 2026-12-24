export type LoadingScreenProps = {
  error: string
  locationReady: boolean
  playerSessionReady: boolean
  mapReady: boolean
  pointsOfInterestReady: boolean
  onRetry: () => void
  onFinished: () => void
}
