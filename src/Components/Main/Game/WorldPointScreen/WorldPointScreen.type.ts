import type { ReactNode } from 'react'

import type { PointOfInterest } from '../../../../Types'

export type WorldPointScreenVariant = 'access-point' | 'dungeon'

export type WorldPointScreenProps = {
  variant: WorldPointScreenVariant
  point: PointOfInterest
  children?: ReactNode
  closeButton?: ReactNode
  controls?: ReactNode
}
