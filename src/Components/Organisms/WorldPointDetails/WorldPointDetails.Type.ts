import type { ReactNode } from 'react'

import type { PointOfInterest } from '@/Types/Index'

export type WorldPointDetailsVariant = 'access-point' | 'dungeon'

export type WorldPointDetailsProps = {
  variant: WorldPointDetailsVariant
  point: PointOfInterest
  children?: ReactNode
  closeButton?: ReactNode
  controls?: ReactNode
}
