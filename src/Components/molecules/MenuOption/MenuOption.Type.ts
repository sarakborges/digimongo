import type { ReactNode } from 'react'

export type MenuOptionProps = {
  title: string
  description: string
  icon: ReactNode
  onClick: () => void
}
