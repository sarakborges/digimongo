type GameConfirmationButtonsBaseProps = {
  cancelLabel: string
  confirmLabel: string
  onCancel: () => void
  cancelDisabled?: boolean
  confirmDisabled?: boolean
  showConfirm?: boolean
}

export type GameConfirmationButtonsProps = GameConfirmationButtonsBaseProps &
  (
    | {
        confirmType?: 'button'
        onConfirm: () => void
      }
    | {
        confirmType: 'submit'
        onConfirm?: never
      }
  )
