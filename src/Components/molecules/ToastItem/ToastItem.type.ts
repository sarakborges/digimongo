import type { GameToast } from '../../../../Types'

export type ToastItemProps = {
  toast: GameToast
  onDismiss: (toastId: number) => void
}
