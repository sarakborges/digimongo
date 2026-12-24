export type ModalConfirmationActionsProps = {
  cancelLabel: string
  confirmLabel: string
  onCancel: () => void
  onConfirm: () => void
  cancelDisabled?: boolean
  confirmDisabled?: boolean
  showConfirm?: boolean
  confirmType?: 'button' | 'submit'
  layout?: 'default' | 'end'
}
