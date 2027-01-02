export type GameStartupStatus =
  | 'session-error'
  | 'loading'
  | 'transitioning'
  | 'complete'

export type GameStartupLayerProps = {
  status: GameStartupStatus
  locationError: string | null
  onRetry: () => void
  onFinished: () => void
}
