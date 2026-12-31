import type { GameToast } from '../../../../Types'

export type ToastStackProps = {
  toasts: GameToast[]
  onDismiss: (toastId: number) => void
}
