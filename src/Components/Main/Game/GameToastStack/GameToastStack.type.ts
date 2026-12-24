import type { GameToast } from '../../../../Types'

export type GameToastStackProps = {
  toasts: GameToast[]
  onDismiss: (toastId: number) => void
}
