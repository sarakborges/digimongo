import type { ReactNode } from 'react'

export type MapActionButtonProps = {
  icon: ReactNode
  label: string
  position: 'center' | 'right'
  onClick: () => void
  stopPropagation?: boolean
}
