export type ConfirmationButtonsProps = {
  cancelLabel: string
  confirmLabel: string
  onCancel: () => void
  onConfirm?: () => void
  cancelDisabled?: boolean
  confirmDisabled?: boolean
}
