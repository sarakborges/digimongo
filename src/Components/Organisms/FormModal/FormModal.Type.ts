import type { ReactNode } from 'react'

export type FormModalProps = {
  title: string
  children: ReactNode
  onSave: () => void
  className?: string
}
