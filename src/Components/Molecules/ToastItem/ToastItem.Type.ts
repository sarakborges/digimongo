import type { GameToast } from '@/Types/Index'

export type ToastItemProps = {
  toast: GameToast
  onDismiss: (toastId: number) => void
}
