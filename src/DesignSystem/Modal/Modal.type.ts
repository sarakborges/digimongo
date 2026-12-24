import type { ReactNode } from 'react'

export type ModalProps = {
  label: string
  children: ReactNode
  className?: string
  descriptionId?: string
}
