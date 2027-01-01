import type { GameToast } from '@/Types/Index'

export type ToastStackProps = {
  toasts: GameToast[]
  onDismiss: (toastId: number) => void
}
