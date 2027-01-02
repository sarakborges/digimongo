import type { ReactNode } from 'react'

export type DigimonDecomposeModalProps = {
  displayName: string
  onCancel: () => void
  onConfirm: () => void
  operationFeedback?: ReactNode
  status: 'idle' | 'saving' | 'error'
}
