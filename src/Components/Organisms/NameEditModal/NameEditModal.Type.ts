import type { ReactNode } from 'react'

export type NameEditModalProps = {
  title: string
  children: ReactNode
  onSave: () => void
  className?: string
}
