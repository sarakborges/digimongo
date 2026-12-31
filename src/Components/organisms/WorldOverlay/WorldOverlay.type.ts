import type { GameToast } from '@/Types'

export type WorldOverlayScreen = 'menu' | 'profile' | 'quests'

export type WorldOverlayProps = {
  isMapActive: boolean
  toasts: GameToast[]
  onJoystickInput: (input: { x: number; y: number }) => void
  onDismissToast: (toastId: number) => void
  onNavigate: (screen: WorldOverlayScreen) => void
}
