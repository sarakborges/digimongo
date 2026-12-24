import type { GameToast } from '../../../../Types'

export type GameToastItemProps = {
  toast: GameToast
  onDismiss: (toastId: number) => void
}
