import type { GameToast } from '@/Types'

export type GameWorldOverlayProps = {
  isMapActive: boolean
  toasts: GameToast[]
  onJoystickInput: (input: { x: number; y: number }) => void
  onDismissToast: (toastId: number) => void
  onOpenMenu: () => void
  onOpenProfile: () => void
  onOpenQuests: () => void
}
