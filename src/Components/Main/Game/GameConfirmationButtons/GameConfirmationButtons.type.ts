export type GameConfirmationButtonsProps = {
  cancelLabel: string
  confirmLabel: string
  onCancel: () => void
  onConfirm?: () => void
  cancelDisabled?: boolean
  confirmDisabled?: boolean
}
