import type { ReactNode } from 'react'

export type MainMenuScreenOptionProps = {
  title: string
  description: string
  icon: ReactNode
  onClick: () => void
}
