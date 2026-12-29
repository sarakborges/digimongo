import type { GameToast } from '@/Types'

export type GameWorldOverlayScreen = 'menu' | 'profile' | 'quests'

export type GameWorldOverlayProps = {
  isMapActive: boolean
  toasts: GameToast[]
  onJoystickInput: (input: { x: number; y: number }) => void
  onDismissToast: (toastId: number) => void
  onNavigate: (screen: GameWorldOverlayScreen) => void
}
