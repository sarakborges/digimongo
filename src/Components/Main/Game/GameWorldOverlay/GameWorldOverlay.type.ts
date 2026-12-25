import type { GameToast } from '../../../../Types'

export type GameWorldOverlayProps = {
  isMapActive: boolean
  loadingFinished: boolean
  error: string
  locationReady: boolean
  playerSessionReady: boolean
  mapReady: boolean
  pointsOfInterestReady: boolean
  profileName: string
  experience: number
  toasts: GameToast[]
  onJoystickInput: (input: { x: number; y: number }) => void
  onRetryLocation: () => void
  onLoadingFinished: () => void
  onDismissToast: (toastId: number) => void
  onOpenMenu: () => void
  onOpenProfile: () => void
  onOpenQuests: () => void
}
