import type { ReactNode } from 'react'

export type ModalProps = {
  label: string
  children: ReactNode
  variant?: 'level-up' | 'first-visit'
  descriptionId?: string
}
