import type { ReactNode } from 'react'

export type WorldPointScreenVariant = 'access-point' | 'dungeon'

export type WorldPointScreenProps = {
  variant: WorldPointScreenVariant
  ariaLabel: string
  categoryLabel: string
  name: string
  imageUrl?: string
  children?: ReactNode
  closeButton?: ReactNode
  controls?: ReactNode
  available?: boolean
}
