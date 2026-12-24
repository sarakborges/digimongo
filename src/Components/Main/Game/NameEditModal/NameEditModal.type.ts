import type { ReactNode } from 'react'

export type NameEditModalProps = {
  open: boolean
  title: string
  inputId: string
  inputLabel: string
  value: string
  saveLabel: string
  cancelLabel: string
  maxLength?: number
  required?: boolean
  onChange: (value: string) => void
  onCancel: () => void
  onSave: () => void
  operationFeedback?: ReactNode
  isSaving?: boolean
}
