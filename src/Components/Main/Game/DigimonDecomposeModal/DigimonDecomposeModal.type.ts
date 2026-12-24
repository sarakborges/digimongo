import type { ReactNode } from 'react'

export type DigimonDecomposeModalProps = {
  open: boolean
  displayName: string
  onCancel: () => void
  onConfirm: () => void
  operationFeedback?: ReactNode
  isSaving?: boolean
  hasError?: boolean
}
