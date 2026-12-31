import type { RefObject } from 'react'

import type { DigimonMovementPattern } from '@/Types'

export type CaptureTargetProps = {
  targetRef: RefObject<HTMLDivElement | null>
  width: number
  height: number
  movementPatterns: DigimonMovementPattern[]
  image?: string
}
